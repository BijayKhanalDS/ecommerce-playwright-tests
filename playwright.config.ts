import { defineConfig, devices } from '@playwright/test';

/**
 * Two kinds of tests live in this repo:
 *  - UI tests for the practice web shop (run in Chromium, Firefox and WebKit)
 *  - API tests for a practice REST API (no browser needed)
 *
 * Base URLs can be overridden with environment variables, so the same suite
 * can point at another environment without code changes.
 */
const SHOP_URL = process.env.SHOP_URL ?? 'https://www.saucedemo.com';
const API_URL = process.env.API_URL ?? 'https://restful-booker.herokuapp.com';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI, // fail CI if someone left test.only in the code
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  timeout: 30_000,
  expect: { timeout: 5_000 },

  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    // JUnit XML can be imported into Jira X-Ray as test execution results
    ['junit', { outputFile: 'test-results/junit.xml' }],
  ],

  use: {
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      testDir: './tests/ui',
      use: { ...devices['Desktop Chrome'], baseURL: SHOP_URL },
    },
    {
      name: 'firefox',
      testDir: './tests/ui',
      use: { ...devices['Desktop Firefox'], baseURL: SHOP_URL },
    },
    {
      name: 'webkit',
      testDir: './tests/ui',
      use: { ...devices['Desktop Safari'], baseURL: SHOP_URL },
    },
    {
      name: 'api',
      testDir: './tests/api',
      use: {
        baseURL: API_URL,
        extraHTTPHeaders: { Accept: 'application/json' },
      },
    },
  ],
});
