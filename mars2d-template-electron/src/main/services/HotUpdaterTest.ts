import { app, BrowserWindow } from "electron";
import { UpdateElectron, UpdateInfo, UpdateJson, UpdateStatus } from "electron_updater_node_core"
import { join } from "path";
import { version } from '../../../package.json'
import { Readable } from "stream";
import axios from 'axios'
const request = axios.create()
import updateConfig from "../../../updateConfig.json";

/**
 * 增量更新（electron_updater_node_core 0.3.x 的类式 API）：
 * checkForUpdates → downloadUpdate → install，结果映射为 UpdateStatus 供主进程判断。
 */
export async function updater(windows?: BrowserWindow): Promise<UpdateStatus> {
  const statusCallback = (status: UpdateInfo) => {
    if (windows) windows.webContents.send('hot-update-status', status);
  }
  const downloadFn = async (url: string): Promise<Readable> => {
    const response = await request({
      method: 'get',
      url: url,
      responseType: 'stream',
    });
    return response.data;
  }
  const dirDirectory = join(app.getAppPath(), '..', '..');
  const tempDirectory = join(dirDirectory, updateConfig.tempDirectory);
  try {
    const res = await request({ url: `${updateConfig.url}/${updateConfig.updateJsonName}.json?time=${new Date().getTime()}`, })
    const updateJson: UpdateJson = res.data;
    const updaterInstance = new UpdateElectron(
      statusCallback,
      updateConfig.updaterName || "updater",
      version,
      app.getPath('exe'),
      tempDirectory,
      updateConfig.updateJsonName,
      updateJson,
      `${updateConfig.url}/${updateConfig.target + updateJson.version}`,
      downloadFn
    );
    const updateCount = await updaterInstance.checkForUpdates();
    if (updateCount === 0) {
      return UpdateStatus.HaveNothingUpdate;
    }
    const downloaded = await updaterInstance.downloadUpdate();
    if (!downloaded) {
      return UpdateStatus.Failed;
    }
    const installed = await updaterInstance.install();
    return installed ? UpdateStatus.Success : UpdateStatus.Failed;
  } catch (error) {
    console.log(error);
    const updateInfo = new UpdateInfo();
    updateInfo.status = 'failed'
    updateInfo.message = error
    if (windows) windows.webContents.send('hot-update-status', updateInfo)
    return UpdateStatus.Failed;
  }
}
