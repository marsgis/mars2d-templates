import { inject } from "vue"
import { Util, type Map } from "mars2d"

/** npm 发布版 Map 类型暂未声明 templateValues，这里补结构类型，避免 any 扩散 */
type MapWithTemplateValues = Map & { templateValues?: Record<string, string> }

export default function useServerUrl() {
  const getMapInstance = inject<() => MapWithTemplateValues>("getMapInstance")
  return (url: string) => Util.template(url, getMapInstance?.()?.templateValues)
}
