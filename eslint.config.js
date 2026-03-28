import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import pluginVue from "eslint-plugin-vue";
import eslintConfigPrettier from "eslint-config-prettier";
import { defineConfig } from "eslint/config";

export default defineConfig([
  // 忽略文件
  {
    ignores: ["**/node_modules/**", "**/dist/**", "**/coverage/**", "*.config.js"]
  },
  // 基础配置
  {
    files: ["**/*.{js,mjs,cjs,ts,mts,cts,vue}"],
    plugins: { js },
    extends: ["js/recommended"],
    languageOptions: { globals: globals.browser },
    rules: {
      "no-unused-vars": "off",  // 关闭 JS 的 no-unused-vars
      "@typescript-eslint/no-unused-vars": "off"
    }
  },
  // TypeScript 配置
  tseslint.configs.recommended,
  // Vue 配置
  pluginVue.configs["flat/essential"],
  // Vue 文件解析
  {
    files: ["**/*.vue"],
    languageOptions: { WW
      parserOptions: { parser: tseslint.parser }
    }
  },
  // Prettier 配置（必须放在最后）
  eslintConfigPrettier
]);