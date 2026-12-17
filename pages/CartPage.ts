import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * /view_cart — Sepet tablosu, ürün silme, Proceed To Checkout
 * Kullanan test case'ler: 11-17, 20, 22-24
 */
export class CartPage extends BasePage {
  protected readonly path = '/view_cart';
  constructor(page: Page) {
    super(page);
  }
}
