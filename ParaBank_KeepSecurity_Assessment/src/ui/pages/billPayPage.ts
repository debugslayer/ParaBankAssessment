import { expect } from "@playwright/test";
import { AppPage } from "./appPage";

export class BillPayPage extends AppPage {
  private readonly billPayNav;
  private readonly formRoot;

  constructor(page) {
    super(page);
    this.billPayNav = page.getByRole("link", { name: "Bill Pay" });
    this.formRoot = page.locator("#billpayForm");
  }

  async openBillPay(): Promise<void> {
    await this.billPayNav.click();
    await this.waitForVisible(this.formRoot);
  }

  async enterPayeeDetails(data: {
    name: string;
    street: string;
    city: string;
    state: string;
    zip: string;
    phone: string;
    account: string;
    amount: string;
  }): Promise<void> {
    await this.typeText("input[name='payee.name']", data.name);
    await this.typeText("input[name='payee.address.street']", data.street);
    await this.typeText("input[name='payee.address.city']", data.city);
    await this.typeText("input[name='payee.address.state']", data.state);
    await this.typeText("input[name='payee.address.zipCode']", data.zip);
    await this.typeText("input[name='payee.phoneNumber']", data.phone);

    await this.typeText("input[name='payee.accountNumber']", data.account);
    await this.typeText("input[name='verifyAccount']", data.account);
    await this.typeText("input[name='amount']", data.amount);
  }

  async sendPayment(): Promise<void> {
    // A small pause
    await this.page.waitForTimeout(900);
    await this.page.getByRole("button", { name: "Send Payment" }).click();
  }

  async confirmPayment(name: string, amount: string): Promise<void> {
    const container = this.page.locator("#billpayResult");
    await this.waitForVisible(container);

    const heading = container.locator("h1.title");
    await expect(heading).toHaveText("Bill Payment Complete");

    const message = (
      await container.locator("p").first().textContent()
    )?.trim();
    if (!message || !message.includes(name) || !message.includes(amount)) {
      throw new Error(`Unexpected bill payment message: ${message}`);
    }
  }
}
