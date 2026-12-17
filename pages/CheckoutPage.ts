import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * /checkout — Adres bilgileri, sipariş özeti, yorum ve Place Order
 * Kullanan test case'ler: 14-16, 23, 24
 */
export class CheckoutPage extends BasePage {
  protected readonly path = '/checkout';
  constructor(page: Page) {
    super(page);
  }
}
