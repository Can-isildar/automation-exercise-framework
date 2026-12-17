import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * /payment — Kart bilgileri formu, sipariş onayı ve fatura indirme
 * Kullanan test case'ler: 14-16, 24
 */
export class PaymentPage extends BasePage {
  protected readonly path = '/payment';
  constructor(page: Page) {
    super(page);
  }
}
