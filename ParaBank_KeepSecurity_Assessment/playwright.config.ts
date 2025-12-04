import { defineConfig } from "@playwright/test";
import dotenv from "dotenv";

dotenv.config();

export default defineConfig({
  testDir: "./src/ui/tests",
  timeout: 30 * 1000,

  use: {
    baseURL: process.env.APP_BASE_URL,
    headless: true,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
  },

  reporter: [["html", { outputFolder: "playwright-report" }]],
});
