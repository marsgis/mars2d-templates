const js = require("@eslint/js")
const globals = require("globals")
const html = require("eslint-plugin-html")
const babelParser = require("@babel/eslint-parser")
const eslintPluginPrettierRecommended = require("eslint-plugin-prettier/recommended")

const sharedGlobals = {
  ...globals.browser,
  defineProps: "readonly",
  defineEmits: "readonly",
  defineExpose: "readonly",
  withDefaults: "readonly",

  currentPath: "readonly",
  globalMsg: "readonly",
  globalAlert: "readonly",
  globalNotify: "readonly",
  showLoading: "readonly",
  hideLoading: "readonly",

  Cesium: "readonly",
  mars3d: "readonly",
  L: "readonly",
  mars2d: "readonly",
  es5widget: "readonly",

  turf: "readonly",
  THREE: "readonly",
  Ammo: "readonly",
  echarts: "readonly",
  Terraformer: "readonly",
  AMap: "readonly",
  BMap: "readonly",
  kgUtil: "readonly",
  netcdfjs: "readonly",
  ol: "readonly",
  olcs: "readonly",
  mapv: "readonly",

  $: "readonly",
  haoutil: "readonly",
  sendAjax: "readonly",
  toastr: "readonly",
  layer: "readonly",
  localforage: "readonly",
  JB: "readonly",
  h337: "readonly",
  jeDate: "readonly",
  kriging: "readonly"
}

module.exports = [
  {
    ignores: ["lib/**", "dist/**", "node_modules/**", "docs/**", "bin/**", "**/*.sh", "**/*.md", ".vscode/**", ".idea/**", "Dockerfile"]
  },
  js.configs.recommended,
  {
    files: ["**/*.{js,html}"],
    languageOptions: {
      parser: babelParser,
      parserOptions: {
        requireConfigFile: false,
        sourceType: "module",
        babelOptions: {
          babelrc: false,
          configFile: false,
          presets: ["@babel/preset-env"]
        }
      },
      globals: sharedGlobals
    },
    plugins: {
      html
    },
    rules: {
      // mars2d-es5-project 项目专用：便于业务开发调试
      "no-unused-vars": "off",
      "prefer-regex-literals": "off",
      "comma-dangle": "off",
      eqeqeq: "off",
      "no-var": "off",
      "no-undef": "warn",
      // ESLint 10 新增规则：ES5 业务代码大量使用 var 提升后再赋值的写法，逐处改造收益低
      "no-unassigned-vars": "off",
      "no-useless-assignment": "off",

      camelcase: "off",
      indent: "off",
      quotes: ["error", "double", { avoidEscape: true, allowTemplateLiterals: true }],
      curly: ["error", "all"],

      "padded-blocks": "off",
      "consistent-return": "off",
      "default-case": "off",
      "block-scoped-var": "error",
      "guard-for-in": "off",
      "constructor-super": "error",
      "dot-location": ["off", "property"],
      "comma-style": ["error", "last"],
      "space-before-function-paren": "off",
      "object-curly-newline": ["error", { multiline: true, consistent: true }],
      "computed-property-spacing": ["error", "never"],

      "no-debugger": "warn",
      "no-console": "off",
      "no-trailing-spaces": "off",
      "no-prototype-builtins": "off",
      "no-template-curly-in-string": "off",
      "no-mixed-spaces-and-tabs": "error",
      "no-new": "error",
      "no-new-wrappers": "error",
      "no-self-assign": "error",
      "no-self-compare": "error",
      "no-case-declarations": "error",
      "no-extend-native": "error",
      "no-extra-bind": "error",
      "no-extra-label": "error",
      "no-fallthrough": "error",
      "no-floating-decimal": "error",
      "no-global-assign": "error",
      "no-multi-str": "error",
      "no-const-assign": "error",
      "no-dupe-class-members": "error",
      "no-duplicate-imports": "off",
      "no-useless-constructor": "off",
      "no-useless-escape": "off",
      "no-dupe-keys": "error",
      "no-func-assign": "error",
      "no-nested-ternary": "error",
      "no-multiple-empty-lines": ["error", { max: 3 }],
      "new-cap": "off"
    }
  },
  {
    files: ["eslint.config.js", "gulpfile.js", "build/**/*.js"],
    languageOptions: {
      sourceType: "commonjs",
      globals: {
        ...globals.node
      }
    }
  },
  eslintPluginPrettierRecommended
]
