import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * /products — "All Products" listesi, arama, kategori ve marka filtreleri
 * Kullanan test case'ler: 8, 9, 12, 18-21
 */
export class ProductsPage extends BasePage {
  protected readonly path = '/products';
  constructor(page: Page) {
    super(page);
  }
}
