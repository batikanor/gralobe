import { defineConfig } from "vitest/config";
import { regionalData } from "./scripts/regions";

export default defineConfig({
  define: { ...regionalData },
  test: {
    environment: "node",
    include: ["{src,own-numbers}/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}"],
    coverage: {
      provider: "v8",
      reporter: ["text", "json", "html"],
    },
  },
});
