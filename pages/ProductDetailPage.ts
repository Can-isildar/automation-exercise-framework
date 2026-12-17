import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * /product_details/{id} — Ürün bilgileri, adet, sepete ekleme ve yorum formu
 * Kullanan test case'ler: 8, 13, 21
 */
export class ProductDetailPage extends BasePage {
  // Yol ürüne göre değişir (/product_details/1, /2 ...). Testler genelde ürün listesinden
  // "View Product"a tıklayarak gelir; navigate() doğrudan açmak gerekirse 1 numaralı ürünü açar.
  protected readonly path = '/product_details/1';

  constructor(page: Page) {
    super(page);
  }
}
