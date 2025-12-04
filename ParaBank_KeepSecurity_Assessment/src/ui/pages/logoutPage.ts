import { AppPage } from "./appPage";

export class LogoutPage extends AppPage {
  private readonly logoutLink;
  private readonly loginForm;

  constructor(page) {
    super(page);
    this.logoutLink = page.getByRole("link", { name: "Log Out" });
    this.loginForm = page.locator("form[action*='login']");
  }

  async logOut(): Promise<void> {
    await this.page.waitForTimeout(300);
    await this.logoutLink.click();
  }

  async verifyLoggedOut(): Promise<void> {
    await this.waitForVisible(this.loginForm);
    const current = this.page.url();
    if (!current.includes("index.htm")) {
      throw new Error(`Expected to be back on login screen, got: ${current}`);
    }
  }
}
