'use strict'

import { app, session } from 'electron'
import { existsSync } from 'fs'
import InitWindow from './services/windowManager'
import DisableButton from './config/DisableButton'
function onAppReady() {
  new InitWindow().initWindow()
  DisableButton.Disablef12()
  if (process.env.NODE_ENV === 'development') {
    const { VUEJS3_DEVTOOLS } = require("electron-devtools-vendor");
    // electron-devtools-vendor 3.x 未内置 vuejs3-devtools，缺失时跳过，避免未处理的 Promise 拒绝
    if (existsSync(VUEJS3_DEVTOOLS)) {
      session.defaultSession.extensions.loadExtension(VUEJS3_DEVTOOLS, {
        allowFileAccess: true,
      }).then(() => {
        console.log('已安装: vue-devtools')
      }).catch((error: Error) => {
        console.warn('vue-devtools 加载失败:', error.message)
      })
    } else {
      console.warn('未找到 Vue3 DevTools 扩展，跳过加载')
    }
  }
}

app.whenReady().then(onAppReady)

// 由于9.x版本问题，需要加入该配置关闭跨域问题
app.commandLine.appendSwitch('disable-features', 'OutOfBlinkCors')

app.on('window-all-closed', () => {
  // 所有平台均为所有窗口关闭就退出软件
  app.quit()
})
app.on('browser-window-created', () => {
  console.log('window-created')
})

if (process.defaultApp) {
  if (process.argv.length >= 2) {
    app.removeAsDefaultProtocolClient('electron-vue-template')
    console.log('由于框架特殊性开发环境下无法使用')
  }
} else {
  app.setAsDefaultProtocolClient('electron-vue-template')
}
