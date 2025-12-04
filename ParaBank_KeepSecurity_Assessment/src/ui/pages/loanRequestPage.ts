import { expect } from "@playwright/test";
import { AppPage } from "./appPage";

export class LoanRequestPage extends AppPage {
  private readonly link;
  private readonly formBox;

  constructor(page) {
    super(page);
    this.link = page.getByRole("link", { name: "Request Loan" });
    this.formBox = page.getByRole("table");
  }

  async openLoanPage(): Promise<void> {
    await this.link.click();
    await this.waitForVisible(this.formBox);
  }

  async fillLoanForm(options: { loan: string; down: string }): Promise<void> {
    const { loan, down } = options;

    await this.typeText("#amount", loan);
    await this.typeText("#downPayment", down);

    // ParaBank uses a select, but we let it choose the default account.
    await this.page.waitForTimeout(600);

    await this.page.getByRole("button", { name: "Apply Now" }).click();
  }

  async verifyApproval(): Promise<void> {
    const panel = this.page.locator("#requestLoanResult");
    await this.waitForVisible(panel);

    const heading = panel.locator("h1.title");
    await expect(heading).toHaveText("Loan Request Processed");

    // Table contains provider, date, and status
    const statusCell = panel.getByRole("cell", { name: "Approved" });
    await expect(statusCell).toHaveText("Approved");

    // Message + new account number — verify they exist
    const paragraphs = panel.locator("p");
    const message1 = (await paragraphs.nth(1).textContent())?.trim() || "";
    if (!message1.includes("approved")) {
      throw new Error(`Unexpected loan message: ${message1}`);
    }
  }
}
