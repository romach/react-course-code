import { defineConfig } from "orval";

export default defineConfig({
  library: {
    input: "./openapi.json",
    output: {
      target: "./src/api/generated.ts",
      client: "fetch",
      override: {
        mutator: {
          path: "./src/api/fetchJson.ts",
          name: "fetchJson",
        },
        fetch: {
          includeHttpResponseReturnType: false,
        },
      },
    },
  },
});
