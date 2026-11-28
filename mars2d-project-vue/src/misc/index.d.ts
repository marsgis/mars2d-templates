/**
 * ts下为window定义全局变量
 * @copyright mars2d.cn
 * @author 木遥 2022-01-01
 */

export {}
declare global {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type -- 保留空声明，供业务项目自行扩展 window 全局类型
  interface Window {

  }
}
