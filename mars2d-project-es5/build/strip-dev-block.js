/**
 * 发布产物清理：移除 dist/lib/include-lib.js 中仅用于本地调试的代码块。
 *
 * 源码里的调试块由 `// #region 本地调试` … `// #endregion` 包裹：ES5 示例页靠 include-lib.js
 * 同步 document.write 引入 SDK，改写必须发生在该文件内部（早于 load()），无法像 vite 项目那样在 dev 时注入，
 * 因此改为构建（gulp build）之后按标记区间裁剪，保证发布包不携带调试开关。
 */
const fs = require("fs")
const path = require("path")

const distLibFile = path.resolve(__dirname, "../dist/lib/include-lib.js")
const beginMarker = "// #region 本地调试"
const endMarker = "// #endregion"

function main() {
  if (!fs.existsSync(distLibFile)) {
    console.log("[strip-dev] 跳过：未找到 " + path.relative(process.cwd(), distLibFile))
    return
  }

  const content = fs.readFileSync(distLibFile, "utf8")
  const beginIdx = content.indexOf(beginMarker)
  const endIdx = beginIdx === -1 ? -1 : content.indexOf(endMarker, beginIdx)

  if (beginIdx === -1 || endIdx === -1) {
    console.log("[strip-dev] 跳过：未找到本地调试代码块标记（#region / #endregion）")
    return
  }

  const stripped = (content.slice(0, beginIdx).trimEnd() + "\n\n" + content.slice(endIdx + endMarker.length).trimStart()).trimEnd() + "\n"
  fs.writeFileSync(distLibFile, stripped)
  console.log("[strip-dev] 已移除 dist/lib/include-lib.js 的本地调试代码块")
}

main()
