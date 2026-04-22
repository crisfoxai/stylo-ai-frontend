import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  outputDir: "./e2e/test-results",
  fullyParallel: false,
  retries: 0,
  timeout: 30000,
  use: {
    baseURL: "http://localhost:3000",
    screenshot: "on",
    trace: "on-first-retry",
  },
  projects: [
    {
      name: "desktop-chrome",
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "mobile-iphone",
      use: {
        ...devices["iPhone 14"],
        defaultBrowserType: "chromium",
      },
    },
    {
      name: "tablet-ipad",
      use: {
        ...devices["iPad (gen 7)"],
        defaultBrowserType: "chromium",
      },
    },
  ],
});
