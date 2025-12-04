import { expect } from "@playwright/test";
import { AppPage } from "./appPage";

export class TransferFundsPage extends AppPage {
  private readonly navLink;
  private readonly amountField;
  private readonly submitTransfer;
  private readonly resultBox;

  constructor(page) {
    super(page);
    this.navLink = page.getByRole("link", { name: "Transfer Funds" });
    this.amountField = page.locator("#amount");
    this.submitTransfer = page.locator(
      "input[type='submit'][value='Transfer']",
    );
    this.resultBox = page.locator("#showResult");
  }

  async openTransfer(): Promise<void> {
    await this.navLink.click();
    await this.waitForVisible(this.amountField);
  }

  async fillAmount(value: string): Promise<void> {
    await this.typeText(this.amountField, value);
  }

  async submit(): Promise<void> {
    // brief pause feels more like a real user flow than instant click spam
    await this.page.waitForTimeout(800);
    await this.submitTransfer.click();
  }

  async verifyTransferMessage(expectedAmount: string): Promise<void> {
    await this.waitForVisible(this.resultBox);

    const title = this.resultBox.locator("h1.title");
    const paragraph = this.resultBox.locator("p").first();

    await expect(title).toHaveText("Transfer Complete!");

    const text = (await paragraph.textContent())?.trim() || "";
    if (!text.includes(expectedAmount)) {
      throw new Error(
        `Transfer confirmation did not contain amount "${expectedAmount}". Actual text: "${text}"`,
      );
    }
  }
}
