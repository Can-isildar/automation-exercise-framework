import { test, expect } from '../../fixtures/api.fixture';
import { testUsers } from '../../helpers/test-data';
import { userDetailResponseSchema } from '../../schemas/account.schema';
import { messageResponseSchema } from '../../schemas/common.schema';

test.describe('Verify Login API', () => {
  test('POST verify login with valid details', async ({ accountApi, registeredAccount }) => {
    const { status, body } = await accountApi.verifyLogin(registeredAccount);

    expect(status).toBe(200);
    
    expect(messageResponseSchema.parse(body)).toEqual({
      responseCode: 200,
      message: 'User exists!'
    });
  });

  test('POST verify login without email parameter returns 400', async ({ accountApi }) => {
    const { status, body } = await accountApi.verifyLoginWithoutEmail(testUsers.invalid.password);

    expect(status).toBe(200);
    expect(messageResponseSchema.parse(body)).toEqual({
      responseCode: 400,
      message: 'Bad request, email or password parameter is missing in POST request.'
    });
  });

  test('DELETE verify login is not supported', async ({ accountApi }) => {
    const { status, body } = await accountApi.deleteVerifyLogin();

    expect(status).toBe(200);
    expect(messageResponseSchema.parse(body)).toEqual({
      responseCode: 405,
      message: 'This request method is not supported.'
    });
  });

  test('POST verify login with invalid details returns 404', async ({ accountApi }) => {
    const { status, body } = await accountApi.verifyLogin(testUsers.invalid);

    expect(status).toBe(200);
    expect(messageResponseSchema.parse(body)).toEqual({
      responseCode: 404,
      message: 'User not found!'
    });
  });
});

test.describe('Account API', () => {
  test('POST create account with valid details', async ({ accountApi, newAccount }) => {
    const { status, body } = await accountApi.create(newAccount);

    expect(status).toBe(200);
    expect(messageResponseSchema.parse(body)).toEqual({
      responseCode: 201,
      message: 'User created!'
    });
  });

  test('DELETE account removes a registered account', async ({ accountApi, registeredAccount }) => {
    const { status, body } = await accountApi.delete(registeredAccount);

    expect(status).toBe(200);
    expect(messageResponseSchema.parse(body)).toEqual({
      responseCode: 200,
      message: 'Account deleted!'
    });
  });

  test('PUT METHOD To Update User Account', async ({ accountApi, registeredAccount }) => {
    const updatedAccount = { ...registeredAccount, city: 'Ottawa', address1: '123 Main St' };
    const { status, body } = await accountApi.update(updatedAccount);

    expect(status).toBe(200);
    expect(messageResponseSchema.parse(body)).toEqual({
      responseCode: 200,
      message: 'User updated!'
    }); 

    // API hiçbir şey değişmese de "User updated!" diyor; değişikliği kayıttan doğrula.
    const detail = await accountApi.getDetailByEmail(registeredAccount.email);
    expect(detail.status).toBe(200);
    expect(userDetailResponseSchema.parse(detail.body).user.city).toBe('Ottawa');
    expect(userDetailResponseSchema.parse(detail.body).user.address1).toBe('123 Main St');
  });
  
    test('GET user account detail by email', async({accountApi, registeredAccount}) => {
    const res = await accountApi.getDetailByEmail(registeredAccount.email);
    expect(res.status).toBe(200);
    const parsed = userDetailResponseSchema.parse(res.body);
    expect(parsed.responseCode).toBe(200);
    expect(parsed.user.email).toBe(registeredAccount.email);
    expect(parsed.user.name).toBe(registeredAccount.name);
  });
});
