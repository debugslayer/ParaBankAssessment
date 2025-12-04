import { test } from "@playwright/test";
import { LoginPage } from "../pages/loginPage";
import { LogoutPage } from "../pages/logoutPage";
import { TransferFundsPage } from "../pages/transferFundsPage";
import { generate } from "../../utils/generate";

test.describe("Transfer Funds", () => {
  test("should move funds between accounts", async ({ page }) => {
    const login = new LoginPage(page);
    const transfer = new TransferFundsPage(page);
    const logout = new LogoutPage(page);

    await login.openLogin();

    const user = process.env.APP_USER || "";
    const pwd = process.env.APP_PASS || "";

    await login.signIn(user, pwd);
    await login.checkLoggedIn();

    // Navigate to the transfer screen
    await transfer.openTransfer();

    // Random amount
    const amount = generate.amount(10, 50);
    console.log(`[test] transferring: $${amount}`);

    await transfer.fillAmount(amount);
    await transfer.submit();

    await transfer.verifyTransferMessage(amount);

    // clean exit
    await logout.logOut();
    await logout.verifyLoggedOut();
  });
});
