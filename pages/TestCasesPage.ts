import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * /test_cases — Test case listesi sayfası
 * Kullanan test case'ler: 7
 */
export class TestCasesPage extends BasePage {
  protected readonly path = '/test_cases';
  constructor(page: Page) {
    super(page);
  }
}
