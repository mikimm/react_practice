import js from "@eslint/js";
import globals from "globals";
import pluginReact from "eslint-plugin-react";
import { defineConfig } from "eslint/config";

export default [
  { files: ["**/*.{js,mjs,cjs,ts,jsx,tsx}"] },
  //移動
  pluginJs.configs.recommended,
  ...tseslint.configs.recommended,
  pluginReactConfig,
  //
  { languageOptions: { globals: globals.browser },
    //追加
    rules: {
      "react/react-in-jsx-scope": "off",
      "react/jsx-uses-react": "off",
    },
    //
  },
];
