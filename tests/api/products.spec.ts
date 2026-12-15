import { test, expect } from '../../fixtures/api.fixture';
import { searchTerms } from '../../helpers/test-data';
import { messageResponseSchema } from '../../schemas/common.schema';
import { productsResponseSchema } from '../../schemas/product.schema';

test.describe('Products API', () => {
  test('GET products list returns valid products', async ({ productsApi }) => {
    const { status, body } = await productsApi.getList();

    expect(status).toBe(200);
    productsResponseSchema.parse(body);
  });

  test('POST products list is not supported', async ({ productsApi }) => {
    const { status, body } = await productsApi.postList();

    expect(status).toBe(200);
    expect(messageResponseSchema.parse(body)).toEqual({
      responseCode: 405,
      message: 'This request method is not supported.'
    });
  });
});

test.describe('Search Product API', () => {
  for (const term of searchTerms) {
    test(`POST search product returns valid products for "${term}"`, async ({ productsApi }) => {
      const { status, body } = await productsApi.search(term);

      expect(status).toBe(200);
      productsResponseSchema.parse(body);
    });
  }

  test('POST search product without search_product parameter returns 400', async ({ productsApi }) => {
    const { status, body } = await productsApi.searchWithoutTerm();

    expect(status).toBe(200);
    expect(messageResponseSchema.parse(body)).toEqual({
      responseCode: 400,
      message: 'Bad request, search_product parameter is missing in POST request.'
    });
  });
});
