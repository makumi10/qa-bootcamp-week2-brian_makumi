import { Page, Locator } from "@playwright/test";

export class HomePage {
  readonly page: Page;
  readonly searchBox: Locator;
  readonly searchButton: Locator;
  readonly productNames: Locator;
  readonly sortDropdown: Locator;
  readonly productPrices: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchBox = page.getByRole("textbox", { name: "Search" });
    this.searchButton = page.getByRole("button", { name: "Search" });
    this.productNames = page.locator('[data-test="product-name"]');
    this.sortDropdown = page.getByRole("combobox");
    this.productPrices = page.getByText(/^\$\d+\.\d{2}$/);
  }

  async goto() {
    await this.page.goto("https://practicesoftwaretesting.com");
  }

  async searchFor(term: string) {
    await this.searchBox.fill(term);
    await this.searchButton.click();
  }

  async sortByPriceLowToHigh() {
    await this.sortDropdown.selectOption({
      label: "Price (Low - High)"
    });
  }

  searchCaption(term: string): Locator {
    return this.page.getByRole("heading", {
      name: `Searched for: ${term}`,
    });
  }

  productNamesNotContaining(term: string): Locator {
    return this.productNames.filter({
      hasNotText: new RegExp(term, "i"),
    });
  }
}