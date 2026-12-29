import { defineConfig, devices } from '@playwright/test';

const TASK_TRACKER_URL = process.env.BASE_URL ?? 'https://tasktracker.qualiadept.eu';
const RUN_LOCALLY = /localhost|127\.0\.0\.1/.test(TASK_TRACKER_URL);
const TASK_TRACKER = { baseURL: TASK_TRACKER_URL, testIdAttribute: 'data-testid' };

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  expect: { timeout: 5_000 },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [['list'], ['html', { open: 'never' }]],

  use: {
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 10_000,
  },

  projects: [
    // Suite A – Task Tracker v1.1, on the three browser engines
    {
      name: 'task-tracker-chromium',
      testDir: './tests/task-tracker',
      use: { ...devices['Desktop Chrome'], ...TASK_TRACKER },
    },
    {
      name: 'task-tracker-firefox',
      testDir: './tests/task-tracker',
      use: { ...devices['Desktop Firefox'], ...TASK_TRACKER },
    },
    {
      name: 'task-tracker-webkit',
      testDir: './tests/task-tracker',
      use: { ...devices['Desktop Safari'], ...TASK_TRACKER },
    },
    // Examples and solutions from chapters 1–7, Chromium only
    {
      name: 's11-exemple',
      testDir: './tests/s11',
      use: { ...devices['Desktop Chrome'], ...TASK_TRACKER },
    },
    // Suite B – TodoMVC (baseURL with a path: mind the trailing /)
    {
      name: 'todomvc',
      testDir: './tests/todomvc',
      use: {
        ...devices['Desktop Chrome'],
        baseURL: 'https://demo.playwright.dev/todomvc/',
      },
    },
    // Suite C – SauceDemo, which uses the data-test attribute
    {
      name: 'saucedemo',
      testDir: './tests/saucedemo',
      use: {
        ...devices['Desktop Chrome'],
        baseURL: 'https://www.saucedemo.com',
        testIdAttribute: 'data-test',
      },
    },
    // On demand only (default: false): intentional mistakes, homework starter
    {
      name: 'locator-lab',
      testDir: './tests/locator-lab',
      default: false,
      use: { ...devices['Desktop Chrome'], ...TASK_TRACKER },
    },
    {
      name: 'tema',
      testDir: './tests/tema',
      default: false,
      use: { ...devices['Desktop Chrome'], ...TASK_TRACKER },
    },
  ],

  // Local only (BASE_URL=http://localhost:3000): start the copy in ./task-tracker
  webServer: RUN_LOCALLY
    ? {
        command: 'npx serve task-tracker -l 3000',
        url: 'http://localhost:3000',
        reuseExistingServer: !process.env.CI,
      }
    : undefined,
});
