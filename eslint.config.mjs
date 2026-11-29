import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  // .github/assets/source holds Node scripts that render the README and SEO images.
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts", ".github/**"]),
]);
