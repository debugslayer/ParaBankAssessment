import { Page, Locator, expect } from "@playwright/test";

export abstract class AppPage {
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Opens a path relative to the configured baseURL.
   */
  protected async open(path: string = "/"): Promise<void> {
    await this.page.goto(path, { waitUntil: "domcontentloaded" });
  }

  /**
   * Returns a Locator; accepts either a string selector or an existing Locator.
   */
  protected resolve(locatorOrSelector: Locator | string): Locator {
    if (typeof locatorOrSelector === "string") {
      return this.page.locator(locatorOrSelector);
    }
    return locatorOrSelector;
  }

  /**
   * Wait until the element is visible on the page.
   */
  protected async waitForVisible(
    locatorOrSelector: Locator | string,
  ): Promise<void> {
    const locator = this.resolve(locatorOrSelector);
    await locator.waitFor({ state: "visible" });
  }

  /**
   * Clicks on the given element.
   */
  protected async click(locatorOrSelector: Locator | string): Promise<void> {
    const locator = this.resolve(locatorOrSelector);
    await locator.click();
  }

  /**
   * Types text into a field after clearing it.
   */
  protected async typeText(
    locatorOrSelector: Locator | string,
    value: string,
  ): Promise<void> {
    const locator = this.resolve(locatorOrSelector);
    await locator.fill("");
    await locator.fill(value);
  }

  /**
   * Simple helper to assert that current URL contains a fragment.
   */
  protected async expectUrlContains(fragment: string): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(fragment));
  }
}
