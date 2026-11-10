import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const config = [
  ...nextVitals,
  ...nextTs,
  {
    ignores: [".next/**", "out/**", ".e2e-build/**", "node_modules/**", "playwright-report/**", "test-results/**", ".lighthouseci/**", "next-env.d.ts"],
  },
];

export default config;
