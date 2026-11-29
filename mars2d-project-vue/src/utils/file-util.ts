/**
 * 文件处理相关 静态Util方法
 *
 * @copyright mars2d.cn
 * @author 木遥 2022-01-01
 */
import { toKml } from "kml-geojson"

/**
 * 读取json文件内容
 *
 * @template T 返回的数据类型
 * @param {*} file 文件选择框选择的文件对象
 * @return {*}  {Promise<T>}
 */
export function readJSON<T>(file: any): Promise<T> {
  return new Promise((resolve, reject) => {
    if (!file) {
      reject(new Error("未选择文件"))
      return
    }
    const fileName = file.name || ""
    const fileType = fileName.substring(fileName.lastIndexOf(".") + 1, fileName.length).toLowerCase()
    if (fileType !== "json") {
      const message = "文件类型不合法,请选择json格式标注文件！"
      alert(message)
      reject(new Error(message))
      return
    }

    if (!window.FileReader) {
      reject(new Error("当前浏览器不支持 FileReader，无法读取文件"))
      return
    }

    const reader = new FileReader()
    reader.onloadend = function () {
      try {
        resolve(JSON.parse(this.result as string))
      } catch (err) {
        const message = "JSON 文件解析失败，请检查文件内容是否完整！"
        alert(message)
        reject(err instanceof Error ? err : new Error(message))
      }
    }
    reader.onerror = function () {
      reject(new Error("文件读取失败"))
    }
    reader.readAsText(file, "UTF-8")
  })
}

export function saveGeoJSON2Kml(geojson: string, options: any): any {
  const geojsonObject = clone(geojson, null, null)

  const kml = toKml(geojsonObject, {
    name: "Mars2D标绘数据",
    documentName: "Mars2D标绘数据文件",
    documentDescription: "标绘数据 by mars2d.cn",
    simplestyle: true,
    ...options,
  })
  return kml
}

function clone(obj: any, removeKeys: any, level: any): any {
  // 避免死循环，拷贝的层级最大深度
  if (level == null) {
    level = 9
  }
  if (removeKeys == null) {
    removeKeys = ["_layer"]
  }

  if (obj === null || typeof obj !== "object") {
    return obj
  }

  // Handle Date
  if (isDate(obj)) {
    const copy = new Date()
    copy.setTime(obj.getTime())
    return copy
  }

  // Handle Array
  if (isArray(obj) && level >= 0) {
    const copy = []
    for (let i = 0, len = obj.length; i < len; i++) {
      copy[i] = clone(obj[i], removeKeys, level - 1)
    }
    return copy
  }

  // Handle Object
  if (typeof obj === "object" && level >= 0) {
    try {
      const copy: any = {}
      for (const attr in obj) {
        // 跳过函数类型的值（attr 是属性名，判断 attr 本身类型没有意义）
        if (typeof obj[attr] === "function") {
          continue
        }
        if (removeKeys.indexOf(attr) !== -1) {
          continue
        }

        if (Object.prototype.hasOwnProperty.call(obj, attr)) {
          copy[attr] = clone(obj[attr], removeKeys, level - 1)
        }
      }
      return copy
    } catch (e) {
      console.log(e)
    }
  }
  return obj
}
function isArray(obj: any) {
  if (typeof Array.isArray === "function") {
    return Array.isArray(obj)
  } else {
    return Object.prototype.toString.call(obj) === "[object Array]"
  }
}
function isDate(obj: any) {
  return typeof obj === "object" && obj.constructor === Date
}
