import { defineConfig } from "vitest/config";
import { fileURLToPath } from "node:url";

export default defineConfig({
  test: {
    environment: "jsdom",
    globals: true,
    // Full-course interaction sweeps render every lesson and both assessment boundaries.
    // The sweep is parameterised over the whole catalogue, so it grows with every subject
    // added: Russian alone walks 150 lessons through the mature-content gate. At 12 subjects
    // this fit in 30s; at 13 the heaviest case crossed it and failed intermittently rather
    // than deterministically, which is the worst failure mode a gate can have.
    testTimeout: 120000,
    maxWorkers: 2,
    setupFiles: ["./src/test/setup.ts"],
  },
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});
