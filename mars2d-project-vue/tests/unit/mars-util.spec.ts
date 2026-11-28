import { describe, expect, it, vi } from "vitest"
import { getQueryString, isLonLat, setAutoHeight } from "@mars/utils/mars-util"

describe("mars-util", () => {
  it("isLonLat 只接受合法的经纬度字符串", () => {
    expect(isLonLat("117.2,31.8")).toBe(true)
    expect(isLonLat("-70.5,-45")).toBe(true)
    expect(isLonLat("180,90")).toBe(true)

    expect(isLonLat("181,31")).toBe(false)
    expect(isLonLat("117.2,91")).toBe(false)
    expect(isLonLat("abc")).toBe(false)
    expect(isLonLat("")).toBe(false)
  })

  it("getQueryString 读取当前地址栏参数", () => {
    window.history.replaceState({}, "", "/?foo=bar&empty=")

    expect(getQueryString("foo")).toBe("bar")
    expect(getQueryString("empty")).toBe("")
    expect(getQueryString("missing")).toBeNull()
  })

  it("setAutoHeight 首次只回调一次，resize 时再次回调，清理后不再回调", () => {
    const container = document.createElement("div")
    container.id = "mars-main-view"
    document.body.appendChild(container)

    const callback = vi.fn()
    const cleanup = setAutoHeight(callback, 10)

    expect(callback).toHaveBeenCalledTimes(1)

    window.dispatchEvent(new Event("resize"))
    expect(callback).toHaveBeenCalledTimes(2)

    cleanup()
    window.dispatchEvent(new Event("resize"))
    expect(callback).toHaveBeenCalledTimes(2)

    document.body.removeChild(container)
  })
})
