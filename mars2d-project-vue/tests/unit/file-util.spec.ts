import { afterEach, describe, expect, it, vi } from "vitest"

// kml-geojson 的源码使用无扩展名的 ESM 相对导入，Vite 直接解析会失败；本用例只覆盖 readJSON
vi.mock("kml-geojson", () => ({
  toKml: vi.fn(() => "<kml />"),
  toGeoJSON: vi.fn(() => ({})),
}))
import { readJSON } from "@mars/utils/file-util"

describe("file-util", () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it("未选择文件时直接 reject", async () => {
    await expect(readJSON(null)).rejects.toThrow("未选择文件")
  })

  it("非 json 后缀时提示并 reject", async () => {
    const alertMock = vi.fn()
    vi.stubGlobal("alert", alertMock)

    await expect(readJSON({ name: "data.txt" })).rejects.toThrow("文件类型不合法")
    expect(alertMock).toHaveBeenCalledTimes(1)
  })

  it("读取合法 json 文件并解析出对象", async () => {
    // happy-dom 的 FileReader 对 File 的文本读取行为不稳定，这里用可控的假实现替换，聚焦 readJSON 的解析逻辑
    class FakeFileReader {
      result: string | null = null
      onloadend: (() => void) | null = null
      onerror: (() => void) | null = null
      readAsText(file: any) {
        this.result = file.text
        this.onloadend?.()
      }
    }
    vi.stubGlobal("FileReader", FakeFileReader)

    const file = { name: "data.json", text: '{"name":"mars2d","version":3}' }

    const result = await readJSON<{ name: string; version: number }>(file)

    expect(result).toEqual({ name: "mars2d", version: 3 })
  })

  it("文件内容不是合法 json 时提示并 reject", async () => {
    const alertMock = vi.fn()
    vi.stubGlobal("alert", alertMock)

    class FakeFileReader {
      result: string | null = null
      onloadend: (() => void) | null = null
      onerror: (() => void) | null = null
      readAsText(file: any) {
        this.result = file.text
        this.onloadend?.()
      }
    }
    vi.stubGlobal("FileReader", FakeFileReader)

    await expect(readJSON({ name: "data.json", text: "{invalid" })).rejects.toThrow()
    expect(alertMock).toHaveBeenCalledTimes(1)
  })
})
