import { test } from "@playwright/test";
import { LoginPage } from "../pages/loginPage";
import { LoanRequestPage } from "../pages/loanRequestPage";
import { LogoutPage } from "../pages/logoutPage";
import { generate } from "../../utils/generate";

test.describe("Loan Request", () => {
  test("user can request a loan and see approval details", async ({ page }) => {
    const login = new LoginPage(page);
    const loan = new LoanRequestPage(page);
    const logout = new LogoutPage(page);

    await login.openLogin();
    await login.signIn(process.env.APP_USER || "", process.env.APP_PASS || "");
    await login.checkLoggedIn();

    // Navigate into the loan application area
    await loan.openLoanPage();

    const values = generate.loan();
    console.log(
      `(loan) submitting request for $${values.amount} with ${values.down} down`,
    );

    await loan.fillLoanForm({
      loan: values.amount,
      down: values.down,
    });

    // Let the form submit + backend respond
    await page.waitForTimeout(350);

    await loan.verifyApproval();

    // final cleanup
    await logout.logOut();
    await logout.verifyLoggedOut();
  });
});
