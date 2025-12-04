import { expect, Locator } from "@playwright/test";
import { AppPage } from "./appPage";

export class LoginPage extends AppPage {
  private userField: Locator;
  private passwordField: Locator;
  private submitBtn: Locator;
  private errorBox: Locator;

  constructor(page) {
    super(page);
    this.userField = page.locator("input[name='username']");
    this.passwordField = page.locator("input[name='password']");
    this.submitBtn = page.locator("input[type='submit']");
    this.errorBox = page.locator("#rightPanel .error");
  }

  async openLogin(): Promise<void> {
    // Base URL comes from .env; path is consistent on ParaBank
    await this.open("/parabank/index.htm");
  }

  async signIn(username: string, password: string): Promise<void> {
    await this.typeText(this.userField, username);
    await this.typeText(this.passwordField, password);
    await this.click(this.submitBtn);
  }

  async checkLoggedIn(): Promise<void> {
    await this.expectUrlContains("overview.htm");

    const heading = this.page.getByRole("heading", {
      name: "Accounts Overview",
    });
    await expect(heading).toBeVisible();
  }

  async checkLoginFailed(): Promise<void> {
    await expect(this.errorBox).toBeVisible();
    const msg = await this.errorBox.textContent();
    if (!msg || !msg.trim()) {
      throw new Error("Login failed, but no error message found.");
    }
  }
}
