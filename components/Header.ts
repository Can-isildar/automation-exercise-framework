import { Page } from '@playwright/test';

/**
 * Her sayfanın üstündeki menü: Home, Products, Cart, Signup / Login, Logout,
 * Delete Account, Test Cases, Contact us ve "Logged in as <ad>" yazısı.
 * Kullanan test case'ler: 1-9, 11-17, 20, 22-24
 */
export class Header {
  constructor(private readonly page: Page) {}
}
