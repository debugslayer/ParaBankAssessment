import { test } from "@playwright/test";
import { LoginPage } from "../pages/loginPage";
import { LogoutPage } from "../pages/logoutPage";
import { BillPayPage } from "../pages/billPayPage";
import { generate } from "../../utils/generate";

test.describe("Bill Payment", () => {
  test("user can send a payment to a new payee", async ({ page }) => {
    const login = new LoginPage(page);
    const bill = new BillPayPage(page);
    const logout = new LogoutPage(page);

    await login.openLogin();
    await login.signIn(process.env.APP_USER || "", process.env.APP_PASS || "");
    await login.checkLoggedIn();

    // Navigate to bill pay
    await bill.openBillPay();

    // Build a simple payee object
    const data = generate.payee();
    const amount = generate.amount(20, 80);
    const acc = generate.accountNumber();

    console.log(`(bill-pay) paying $${amount} to ${data.name}`);

    await bill.enterPayeeDetails({
      name: data.name,
      street: data.street,
      city: data.city,
      state: data.state,
      zip: data.zip,
      phone: data.phone,
      account: acc,
      amount,
    });

    await bill.sendPayment();
    await bill.confirmPayment(data.name, amount);

    // Wrap up
    await logout.logOut();
    await logout.verifyLoggedOut();
  });
});
