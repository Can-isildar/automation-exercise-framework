import { Page } from '@playwright/test';

/**
 * Her sayfanın altındaki bölüm: "Subscription" e-posta kutusu ve başarı mesajı,
 * sayfayı yukarı kaydıran ok butonu.
 * Kullanan test case'ler: 10, 11, 25, 26
 */
export class Footer {
  constructor(private readonly page: Page) {}
}
