import { request } from '@playwright/test';

export async function apiClient() {
  const baseURL =
    process.env.API_BASE_URL ?? 'https://automationexercise.com/api/';

  return await request.newContext({
    baseURL,
    extraHTTPHeaders: {
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      Accept: 'application/json'
    }
  });
}