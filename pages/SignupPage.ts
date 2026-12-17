import { Page, expect, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * /signup — "Enter Account Information" hesap bilgileri formu
 * Kullanan test case'ler: 1, 14, 15, 23, 24
 */
export class SignupPage extends BasePage {
  protected readonly path = '/signup';

  constructor(page: Page) {
    super(page);
  }


}
