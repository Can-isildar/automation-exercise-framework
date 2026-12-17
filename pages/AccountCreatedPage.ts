import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * /account_created — "ACCOUNT CREATED!" mesajı ve Continue butonu
 * Kullanan test case'ler: 1, 14, 15, 23, 24
 */
export class AccountCreatedPage extends BasePage {
  protected readonly path = '/account_created';
  constructor(page: Page) {
    super(page);
  }
}
