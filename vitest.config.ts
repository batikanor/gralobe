import { defineConfig } from "vitest/config";
import { mapFiles } from "./scripts/map-files";
import { regionalData } from "./scripts/regions";

export default defineConfig({
  define: { ...regionalData },
  plugins: [mapFiles()],
  test: {
    environment: "node",
    include: ["src/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}"],
    coverage: {
      provider: "v8",
      reporter: ["text", "json", "html"],
    },
  },
});
