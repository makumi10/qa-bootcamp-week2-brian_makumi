import { test, expect } from "@playwright/test";
import { HomePage } from "../pages/homepage";

test("C3 Sort products by price (Low - High)", async ({ page }) => {
  const homePage = new HomePage(page);

  await homePage.goto();
  await homePage.sortByPriceLowToHigh();

  await expect
    .poll(async () => {
      const texts = await homePage.productPrices.allTextContents();
      const prices = texts.map((text) => Number(text.replace(/[^0-9.]/g, "")));
      return (
        prices.length > 0 &&
        prices.every((price, i) => i === 0 || prices[i - 1] <= price)
      );
    })
    .toBe(true);
});