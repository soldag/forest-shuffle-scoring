import eslintReact from "@eslint-react/eslint-plugin";
import eslint from "@eslint/js";
import eslintConfigPrettier from "eslint-config-prettier";
import { createTypeScriptImportResolver } from "eslint-import-resolver-typescript";
import importPlugin from "eslint-plugin-import-x";
import prettierPlugin from "eslint-plugin-prettier/recommended";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import { defineConfig } from "eslint/config";
import globals from "globals";
import tseslint from "typescript-eslint";

export default defineConfig(
  eslint.configs.recommended,
  tseslint.configs.recommended,
  eslintReact.configs["recommended-typescript"],
  reactHooks.configs.flat.recommended,
  importPlugin.flatConfigs.recommended,
  importPlugin.flatConfigs.react,
  eslintConfigPrettier,
  prettierPlugin,
  {
    ignores: [".vite/", "coverage/", "dist/", "storybook-static/"],
  },
  {
    files: ["**/*.{ts,tsx,js,jsx,mjs,cjs}"],
    languageOptions: {
      ecmaVersion: "latest",
      parserOptions: {
        ecmaVersion: "latest",
        ecmaFeatures: { jsx: true },
        sourceType: "module",
      },
      globals: {
        ...globals.browser,
        process: true,
      },
    },
    plugins: {
      "react-refresh": reactRefresh,
    },
    rules: {
      "comma-dangle": ["error", "always-multiline"],
      "no-duplicate-imports": ["error", { includeExports: true }],
      "no-empty": ["error", { allowEmptyCatch: true }],
      "object-shorthand": "error",

      "@typescript-eslint/naming-convention": [
        "error",
        {
          selector: "default",
          format: ["camelCase"],
          filter: { match: false, regex: "_" },
          leadingUnderscore: "forbid",
          trailingUnderscore: "forbid",
        },
        {
          selector: ["import", "parameter", "variable"],
          format: ["camelCase", "PascalCase"],
          filter: { match: false, regex: "_" },
        },
        {
          selector: "variable",
          modifiers: ["const", "exported"],
          format: ["PascalCase", "UPPER_CASE"],
        },
        {
          selector: ["typeLike", "enumMember"],
          format: ["PascalCase"],
        },
        {
          selector: ["property"],
          format: null,
        },
      ],

      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",
      "react-hooks/set-state-in-effect": "off",
      "@eslint-react/set-state-in-effect": "off",

      "react-refresh/only-export-components": [
        "warn",
        { allowConstantExport: true },
      ],

      "import-x/no-cycle": "error",
      "import-x/no-relative-packages": "error",
      "import-x/no-unresolved": [
        "error",
        {
          ignore: ["^virtual:pwa-register"],
        },
      ],
    },
    settings: {
      "import-x/resolver-next": [createTypeScriptImportResolver()],
    },
  },
  {
    files: ["**/*.{ts,js,mjs,cjs}"],
    ignores: ["src/"],
    languageOptions: {
      globals: {
        ...globals.node,
      },
    },
  },
);
