import { test, expect } from '@playwright/test';
import { apiEndpoints, buildNewAccount, searchTerms, testUsers } from '../../helpers/test-data';
import { Logger } from '../../utils/logger';

const logResult = (message: string) => Logger.test(test.info().title, message);

test.describe('Products API', () => {
  test('GET products list returns products', async ({ request }) => {
    const res = await request.get(apiEndpoints.productsList);
    expect(res.status()).toBe(200);

    const body = await res.json();
    logResult(`responseCode: ${body.responseCode}, products: ${body.products?.length}`);
    expect(body.responseCode).toBe(200);
    expect(body.products.length).toBeGreaterThan(0);
  });

  test('POST products list is not supported', async ({ request }) => {
    const res = await request.post(apiEndpoints.productsList);
    expect(res.status()).toBe(200);

    const body = await res.json();
    logResult(`responseCode: ${body.responseCode}, message: ${body.message}`);
    expect(body.responseCode).toBe(405);
    expect(body.message).toBe('This request method is not supported.');
  });
});

test.describe('Brands API', () => {
  test('GET brands list returns brands', async ({ request }) => {
    const res = await request.get(apiEndpoints.brandsList);
    expect(res.status()).toBe(200);

    const body = await res.json();
    logResult(`responseCode: ${body.responseCode}, brands: ${body.brands?.length}`);
    expect(body.responseCode).toBe(200);
    expect(body.brands.length).toBeGreaterThan(0);
  });

  test('PUT brands list is not supported', async ({ request }) => {
    const res = await request.put(apiEndpoints.brandsList);
    expect(res.status()).toBe(200);

    const body = await res.json();
    logResult(`responseCode: ${body.responseCode}, message: ${body.message}`);
    expect(body.responseCode).toBe(405);
    expect(body.message).toBe('This request method is not supported.');
  });
});

test.describe('Search Product API', () => {
  for (const term of searchTerms) {
    test(`POST search product returns results for "${term}"`, async ({ request }) => {
      const res = await request.post(apiEndpoints.searchProduct, {
        form: { search_product: term },
      });
      expect(res.status()).toBe(200);

      const body = await res.json();
      logResult(`responseCode: ${body.responseCode}, products: ${body.products?.length}, 
        search_term: ${term}`);
      expect(body.responseCode).toBe(200);
      expect(body.products.length).toBeGreaterThan(0);
    });
  }
  test('POST To Search Product without search_product parameter', async ({request}) =>{
    const res = await request.post(apiEndpoints.searchProduct);
    expect(res.status()).toBe(200);

    const body = await res.json();
    logResult(`responseCode: ${body.responseCode}, message: ${body.message}`);
    expect(body.responseCode).toBe(400);
    expect(body.message).toContain('Bad request, search_product parameter is missing in POST request.');
  });
});

test.describe('Verify Login API', () => {
  test('POST To Verify Login with valid details', async ({ request }) => {
    // Test kendi hesabını oluşturur; ortak bir hesaba bağlı kalmaz.
    const account = buildNewAccount();
    const credentials = { email: account.email, password: account.password };

    try {
      const createRes = await request.post(apiEndpoints.createAccount, { form: account });
      expect(createRes.status()).toBe(200);
      expect((await createRes.json()).responseCode).toBe(201);

      const res = await request.post(apiEndpoints.verifyLogin, { form: credentials });
      expect(res.status()).toBe(200);

      const body = await res.json();
      logResult(`responseCode: ${body.responseCode}, message: ${body.message}`);
      expect(body.responseCode).toBe(200);
      expect(body.message).toBe('User exists!');
    } finally {
      // Test geçse de kalsa da oluşturulan hesabı sil.
      const deleteRes = await request.delete(apiEndpoints.deleteAccount, { form: credentials });
      logResult(`cleanup HTTP status: ${deleteRes.status()}`);
    }
  });

  test('POST To Verify Login without email parameter', async ({ request }) => {
    const res = await request.post(apiEndpoints.verifyLogin);
    expect(res.status()).toBe(200);

    const body = await res.json();
    logResult(`responseCode: ${body.responseCode}, message: ${body.message}`);
    expect(body.responseCode).toBe(400);
    expect(body.message).toBe('Bad request, email or password parameter is missing in POST request.');
  });

  test('DELETE To Verify Login', async ({ request }) => {
    const res = await request.delete(apiEndpoints.verifyLogin);
    expect(res.status()).toBe(200);

    const body = await res.json();
    logResult(`responseCode: ${body.responseCode}, message: ${body.message}`);
    expect(body.responseCode).toBe(405);
    expect(body.message).toBe('This request method is not supported.');
  })
 
  test('POST To Verify Login with invalid details', async ({ request }) => {
    const res = await request.post(apiEndpoints.verifyLogin, {form: testUsers.invalid});
    expect(res.status()).toBe(200);

    const body = await res.json();
    logResult(`responseCode: ${body.responseCode}, message: ${body.message}`);
    expect(body.responseCode).toBe(404);
    expect(body.message).toBe('User not found!');
  })

});

test.describe('Create Account API', () => {
  test('POST To Create Account with valid details', async ({ request }) => {
    const account = buildNewAccount();

    try {
      const res = await request.post(apiEndpoints.createAccount, { form: account });
      expect(res.status()).toBe(200);

      const body = await res.json();
      logResult(`responseCode: ${body.responseCode}, message: ${body.message}`);
      expect(body.responseCode).toBe(201);
      expect(body.message).toBe('User created!');
    } finally {
      // Test geçse de kalsa da oluşturulan hesabı sil.
      const res = await request.delete(apiEndpoints.deleteAccount, {
        form: { email: account.email, password: account.password },
      });
      logResult(`cleanup HTTP status: ${res.status()}, email: ${account.email}`);
    }
  });
});

test.describe('Delete Account API', () => {
  test('DELETE METHOD To Delete User Account',async ({request}) =>{
    const account = buildNewAccount();

    const createRes = await request.post(apiEndpoints.createAccount, { form: account });
    expect(createRes.status()).toBe(200);
    const createBody = await createRes.json();
    logResult(`createAccount responseCode: ${createBody.responseCode}, message: ${createBody.message}`);
    expect(createBody.responseCode).toBe(201);
    expect(createBody.message).toBe('User created!');

    const deleteRes = await request.delete(apiEndpoints.deleteAccount, {
      form: { email: account.email, password: account.password },
    })
    expect(deleteRes.status()).toBe(200);
    const deleteBody = await deleteRes.json();
    logResult(`deleteAccount responseCode: ${deleteBody.responseCode}, message: ${deleteBody.message}`);
    expect(deleteBody.responseCode).toBe(200);
    expect(deleteBody.message).toBe('Account deleted!');
  });

});