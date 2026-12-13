import { test, expect } from "@playwright/test";

test("adding a product to the cart shows its details and total", async ({ page }) => {
  await page.goto("/");

  await page.getByRole("textbox", { name: "Search" }).fill("pliers");
  const searchResponse = page.waitForResponse((response) =>
    response.url().includes("/products/search"),
  );
  await page.getByRole("button", { name: "Search" }).click();
  await searchResponse;

  await expect(
    page.getByRole("heading", { name: "Searched for: pliers" }),
  ).toBeVisible();

  const product = page.getByRole("link", { name: /Combination Pliers/ });
  await expect(product).toBeVisible();
  await product.click();

  await expect(
    page.getByRole("heading", { name: "Combination Pliers" }),
  ).toBeVisible();

  const productPriceLocator = page.getByText(/^\$\d+\.\d{2}$/).first();
  await expect(productPriceLocator).toBeVisible();
  const productPriceText = await productPriceLocator.textContent();
  if (!productPriceText) throw new Error("Product page price was not found.");
  const productPrice = productPriceText.trim();

  await page.getByRole("button", { name: "Add to cart" }).click();
  await expect(page.getByRole("alert")).toContainText(
    "Product added to shopping cart.",
  );

  await page.getByRole("link", { name: "cart" }).click();

  const productRow = page.getByRole("row").filter({
    hasText: "Combination Pliers",
  });
  await expect(productRow).toBeVisible();
  await expect(productRow).toContainText(productPrice);
  await expect(productRow.getByRole("spinbutton")).toHaveValue("1");

  const totalRow = page.getByRole("row", { name: /^Total/ });
  await expect(totalRow).toContainText(productPrice);
});