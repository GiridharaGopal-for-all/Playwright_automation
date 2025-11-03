import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  reporter: 'html',
  workers: process.env.CI ? 1 : undefined,
  retries: process.env.CI ? 2 : undefined,
  headless:process.env.CI ? true : false,

  // ✅ Run same tests in multiple browsers
  projects: [
    {
      name: 'Chromium',
      use: { ...devices['Desktop Chrome']},
    },
    // {
    //   name: 'Firefox',
    //   use: { ...devices['Desktop Firefox'], headless: false },
    // },
    // {
    //   name: 'WebKit',
    //   use: { ...devices['Desktop Safari'], headless: false },
    // },
    // {
    //   name: 'Android Chrome', // ✅ New mobile project
    //   use: {
    //     ...devices['Pixel 5'], // emulates Android Chrome on Pixel 5
    //     headless: false,
    //   },
    // }
  ],

  // ✅ Shared settings for all projects
  use: {
    screenshot: 'off',
    video: 'off',
    trace: 'on',
  },
});
