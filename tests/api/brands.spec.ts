import { test, expect } from '../../fixtures/api.fixture';
import { brandsResponseSchema } from '../../schemas/brand.schema';
import { messageResponseSchema } from '../../schemas/common.schema';

test.describe('Brands API', () => {
  test('GET brands list returns valid brands', async ({ brandsApi }) => {
    const { status, body } = await brandsApi.getList();

    expect(status).toBe(200);
    brandsResponseSchema.parse(body);
  });

  test('PUT brands list is not supported', async ({ brandsApi }) => {
    const { status, body } = await brandsApi.putList();

    expect(status).toBe(200);
    expect(messageResponseSchema.parse(body)).toEqual({
      responseCode: 405,
      message: 'This request method is not supported.'
    });
  });
});
