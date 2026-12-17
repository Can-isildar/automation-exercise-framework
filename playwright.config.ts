import fs from 'fs';
import path from 'path';
import { defineConfig, devices } from '@playwright/test';

const envFile = path.join(__dirname, '.env');
if (fs.existsSync(envFile)) process.loadEnvFile(envFile);

const authFile = path.join(__dirname, 'playwright/.auth/user.json');
const uiBaseUrl = process.env.UI_BASE_URL ?? 'https://automationexercise.com';

export default defineConfig({
  testDir: './tests',
  timeout: 30 * 1000,
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,

  reporter: [
    ['list'],
    ['allure-playwright'],
    ['html', { open: 'never' }]
  ],

  use: {
    testIdAttribute: 'data-qa',
    headless: true,
    baseURL: uiBaseUrl,
    viewport: { width: 1280, height: 720 },
    actionTimeout: 10 * 1000,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure'
  },

  projects: [
    {
      name: 'setup',
      testMatch: '**/*.setup.ts'
    },
    {
      // API testleri tarayıcı kullanmaz: bir kez ve sırayla koşar.
      // Paralel isteklerde sunucu 503 dönüyor.
      name: 'api',
      testMatch: 'api/**/*.spec.ts',
      workers: 1,
      // Sunucu yoğunken gelen geçici 503'ler için; sonradan geçen test raporda "flaky" görünür.
      retries: 2
    },
    {
      name: 'chromium',
      testIgnore: '',
      use: { ...devices['Desktop Chrome'], storageState: authFile },
      dependencies: ['setup']
    },
    {
      name: 'firefox',
      testIgnore: 'api/**',
      use: { ...devices['Desktop Firefox'], storageState: authFile },
      dependencies: ['setup']
    },
    {
      name: 'webkit',
      testIgnore: 'api/**',
      use: { ...devices['Desktop Safari'], storageState: authFile },
      dependencies: ['setup']
    }
  ]
});
