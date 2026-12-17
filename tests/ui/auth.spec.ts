import { test, expect } from '../../fixtures/ui.fixtures';
// test.fixme: senaryo henüz yazılmadı. Yazınca 'test.fixme' yerine 'test' yap.
test.describe('Authentication', () => {
  test('Test Case 1: Register User', async ({ homePage, loginPage, signupPage, accountCreatedPage }) => {
  await homePage.expectToBeOpen();
  await homePage.expectToBeVisible();
  await homePage.clickSingUpLoginButton();
  await loginPage.expectToBeOpen();
  });

  test.fixme('Test Case 2: Login User with correct email and password', async ({ homePage, loginPage }) => {
  });

  test.fixme('Test Case 3: Login User with incorrect email and password', async ({ homePage, loginPage }) => {
  });

  test.fixme('Test Case 4: Logout User', async ({ homePage, loginPage }) => {
  });

  test.fixme('Test Case 5: Register User with existing email', async ({ homePage, loginPage }) => {
  });
});
