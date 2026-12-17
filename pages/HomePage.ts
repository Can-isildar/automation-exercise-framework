import { Page, expect, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
/**
 * / — Ana sayfa: slider, kategori ve marka menüsü, ürünler, önerilen ürünler
 * Kullanan test case'ler: 1-6, 8-12, 14-19, 22-26
 */
export class HomePage extends BasePage {
  protected readonly path = '/';
  private readonly bodyLocator: Locator;
  private readonly singUpLoginButtonLocator: Locator;
  constructor(page: Page) {
    super(page);
    this.bodyLocator = this.page.locator('body');
    this.singUpLoginButtonLocator = this.page.getByRole('link', { name: 'Signup / Login' });
  }
  async expectToBeOpen(){
    await this.navigate();
    await expect(this.page).toHaveTitle(/Automation Exercise/);
  }
  async expectToBeVisible() {
    await expect(this.bodyLocator).toBeVisible();
  }
  async clickSingUpLoginButton() {
    await this.singUpLoginButtonLocator.click();
  }
}
 