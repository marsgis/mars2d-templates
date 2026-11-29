<template>
  <div :id="withKeyId" class="mars2d-container"></div>
</template>
<script setup lang="ts">
/**
 * 地图渲染组件
 * @copyright mars2d.cn
 * @author 火星吴彦祖 2022-02-19
 */
import { computed, onUnmounted, onMounted, toRaw } from "vue"
import * as mars2d from "mars2d"
import { $alert, $message } from "@mars/components/mars-ui/index"

const props = withDefaults(
  defineProps<{
    mapKey?: string
    url: string
    options?: any
  }>(),
  {
    mapKey: "default",
    url: undefined,
    options: undefined,
  }
)

// 用于存放地球组件实例
let map: mars2d.Map // 地图对象
// 组件是否已卸载：配置是异步加载的，若加载期间组件被销毁，不能再创建地图
let destroyed = false

// 使用用户传入的 mapKey 拼接生成 withKeyId 作为当前显示容器的id
const withKeyId = computed(() => `mars2d-container-${props.mapKey}`)

// onload事件将在地图渲染后触发
const emit = defineEmits(["onload"])

const initMars2D = async () => {
  try {
    // 获取配置
    let mapOptions
    if (props.url) {
      // 存在url时才读取
      mapOptions = await mars2d.Util.fetchJson({ url: props.url })
      if (mapOptions?.map3d) {
        mapOptions = mapOptions.map3d
      }
      if (props.options) {
        mapOptions = mars2d.Util.merge(mapOptions, toRaw(props.options)) // 合并配置
      }
    } else if (props.options) {
      mapOptions = toRaw(props.options)
    }

    // 等待接口期间组件已卸载，直接放弃初始化，避免创建无人回收的地图实例
    if (destroyed) {
      return
    }

    console.log("Map二维地图构造参数", mapOptions)
    map = new mars2d.Map(withKeyId.value, mapOptions)

    // map构造完成后的一些处理
    onMapLoad()
    emit("onload", map)
  } catch (err) {
    console.error("地图初始化失败", err)
    if (!destroyed) {
      $alert("地图配置加载失败，请检查网络或 config.json 配置后重试！")
    }
  }
}

// map构造完成后的一些处理
function onMapLoad() {
  // Mars2D地图内部使用，如右键菜单弹窗
  // @ts-ignore
  window.globalAlert = $alert
  // @ts-ignore
  window.globalMsg = $message

  // 用于 config.json 中 西藏垭口 图层的详情按钮 演示
  // @ts-ignore
  window.showPopupDetails = (item: any) => {
    $alert(item.NAME)
  }
}

onMounted(() => {
  initMars2D()
})

// 组件卸载之前销毁mars2d实例
onUnmounted(() => {
  destroyed = true
  if (map) {
    try {
      map.destroy()
    } catch (err) {
      console.warn("地图销毁失败", err)
    }
    map = null
  }
})
</script>

<style>
.mars2d-container {
  height: 100%;
  overflow: hidden;
}
/* .leaflet-tile-container img {
  width: 257px !important;
  height: 257px !important;
} */
</style>
