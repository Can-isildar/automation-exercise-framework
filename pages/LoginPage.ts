import { Page, expect, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
/**
 * /login — "Login to your account" ve "New User Signup!" formları aynı sayfada
 * Kullanan test case'ler: 1-5, 14-16, 20, 23, 24
 */
export class LoginPage extends BasePage {
  protected readonly path = '/login';
  private readonly signupTitleLocator : Locator;
  private readonly nameInputLocator : Locator;
  private readonly emailInputLocator : Locator;
  private readonly signupButtonLocator : Locator;
  constructor(page: Page) {
    super(page);
    this.signupTitleLocator = this.page.getByRole('heading', { name: 'New User Signup!' });
    this.nameInputLocator = this.page.getByTestId('signup-name');
    this.emailInputLocator = this.page.getByTestId('signup-email');
    this.signupButtonLocator = this.page.getByTestId('signup-button');
      }
  async expectToBeOpen() {
    await this.expectUrl();
    await expect(this.signupTitleLocator).toBeVisible();
  }
  async fillNameInput(name: string) {
    await this.nameInputLocator.fill(name);
  }
  async fillEmailInput(email: string) {
    await this.emailInputLocator.fill(email);
  }
  async clickSignupButton() {
    await this.signupButtonLocator.click();
  }
  async fillSignupForm(name: string, email: string) {
    await this.fillNameInput(name);
    await this.fillEmailInput(email);
    await this.clickSignupButton();
  }

  }

