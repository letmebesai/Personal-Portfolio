import { defineConfig } from "@playwright/test";
export default defineConfig({
  testMatch: "**/portfolio.spec.ts",
  use: {
    baseURL: "http://localhost:4012",
    channel: process.env.CI ? undefined : "chrome",
  },
  webServer: { command: "node tests/server.mjs", port: 4012 },
});
