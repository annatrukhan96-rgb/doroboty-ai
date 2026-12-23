import { defineConfig, devices } from "@playwright/test";
const testPort = Number(process.env.PLAYWRIGHT_PORT ?? "3106");
if (!Number.isInteger(testPort) || testPort < 1024 || testPort > 65535)
  throw new Error("PLAYWRIGHT_PORT must be an integer between 1024 and 65535.");
const testOrigin = `http://127.0.0.1:${testPort}`;
export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    ...(process.env.PLAYWRIGHT_CHANNEL === "chrome" ? { channel: "chrome" } : {}),
    baseURL: testOrigin,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    command: `npm run preview -- --port ${testPort}`,
    url: testOrigin,
    reuseExistingServer: false,
  },
});
