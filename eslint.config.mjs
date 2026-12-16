import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // These three rules check code is safe for the React Compiler. This repo
    // does not use the compiler, and the patterns they flag (latest-callback
    // refs, setState in effects) work correctly without it. Turn them back on
    // if the compiler is ever adopted.
    rules: {
      "react-hooks/refs": "off",
      "react-hooks/immutability": "off",
      "react-hooks/set-state-in-effect": "off",
    },
  },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts", "docs/**", ".serena/**"]),
]);
