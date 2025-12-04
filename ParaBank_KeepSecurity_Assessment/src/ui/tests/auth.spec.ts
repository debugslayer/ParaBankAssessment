import { test } from "@playwright/test";
import { LoginPage } from "../pages/loginPage";
import { LogoutPage } from "../pages/logoutPage";

test.describe("Authentication flow", () => {
  test("user can sign in and then log out", async ({ page }) => {
    const login = new LoginPage(page);
    const logout = new LogoutPage(page);

    await login.openLogin();

    const user = process.env.APP_USER || "";
    const pass = process.env.APP_PASS || "";

    await login.signIn(user, pass);
    await login.checkLoggedIn();

    await page.waitForTimeout(400);

    await logout.logOut();
    await logout.verifyLoggedOut();
  });
});
