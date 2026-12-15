import { test as base, expect } from '@playwright/test';
import { AccountApi, NewAccount } from '../api/AccountApi';
import { BrandsApi } from '../api/BrandsApi';
import { ProductsApi } from '../api/ProductsApi';
import { buildNewAccount } from '../helpers/test-data';
import { messageResponseSchema } from '../schemas/common.schema';
import { Logger } from '../utils/logger';

interface ApiFixtures {
  productsApi: ProductsApi;
  brandsApi: BrandsApi;
  accountApi: AccountApi;
  /** Henüz kayıtlı olmayan hesap bilgisi. Test hesabı oluşturursa sonunda silinir. */
  newAccount: NewAccount;
  /** Sitede kayıtlı, kullanıma hazır hesap. Test sonunda silinir. */
  registeredAccount: NewAccount;
}

export const test = base.extend<ApiFixtures>({
  productsApi: async ({ request }, use) => {
    await use(new ProductsApi(request));
  },

  brandsApi: async ({ request }, use) => {
    await use(new BrandsApi(request));
  },

  accountApi: async ({ request }, use) => {
    await use(new AccountApi(request));
  },

  newAccount: async ({ accountApi }, use) => {
    const account = buildNewAccount();

    await use(account);

    // use() sonrası, test geçse de kalsa da çalışır.
    // Temizlik hatası testin sonucunu değiştirmez, uyarı olarak yazılır.
    try {
      const { body } = await accountApi.delete(account);
      const { responseCode, message } = messageResponseSchema.parse(body);
      // 404: hesap hiç oluşturulmadı ya da testin kendisi sildi.
      if (responseCode !== 200 && responseCode !== 404) {
        Logger.warn(`Hesap silinemedi: ${account.email} (${responseCode} ${message})`);
      }
    } catch (error) {
      Logger.warn(`Hesap silinemedi: ${account.email}`, error);
    }
  },

  registeredAccount: async ({ accountApi, newAccount }, use) => {
    const { body } = await accountApi.create(newAccount);
    expect(messageResponseSchema.parse(body).responseCode, 'Ön koşul: hesap oluşturulmalı').toBe(201);

    await use(newAccount);
  }
});

export { expect };
