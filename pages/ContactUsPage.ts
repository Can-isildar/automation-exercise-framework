import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * /contact_us — "Get In Touch" formu ve dosya yükleme
 * Kullanan test case'ler: 6
 */
export class ContactUsPage extends BasePage {
  protected readonly path = '/contact_us';
  constructor(page: Page) {
    super(page);
  }
}
