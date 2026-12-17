import { Page, expect } from '@playwright/test';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';

/**
 * Bütün sayfaların ortak temeli. Tek başına kullanılmaz, sayfalar bundan türer.
 * Header ve Footer her sayfada aynı olduğu için burada bir kez oluşturulur (composition).
 *
 * URL tasarımı:
 *  - Sitenin kök adresi TEK yerde durur: playwright.config.ts -> use.baseURL
 *  - Her sayfa yalnızca kendi yolunu (path) bilir: '/login', '/view_cart' ...
 *  - goto('/login') çağrısında Playwright baseURL'i başa ekler.
 */
export abstract class BasePage {
  protected readonly page: Page;
  readonly header: Header;
  readonly footer: Footer;

  /** Sayfanın yolu. abstract: her alt sınıf kendi değerini yazmak ZORUNDA. */
  protected abstract readonly path: string;

  constructor(page: Page) {
    this.page = page;
    this.header = new Header(page);
    this.footer = new Footer(page);
  }

  /** Sayfayı adres çubuğundan doğrudan açar: baseURL + path */
  async navigate() {
    await this.page.goto(this.path);
  }

  /** Tarayıcı bu sayfanın yolunda mı? Sorgu kısmı (?search=...) yok sayılır. */
  async expectUrl() {
    await expect(this.page).toHaveURL((url) => url.pathname === this.path);
  }
}
