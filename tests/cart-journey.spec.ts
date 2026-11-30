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
  await expect(page.getByText("$14.15", { exact: true })).toBeVisible();

  await page.getByRole("button", { name: "Add to cart" }).click();
  await expect(page.getByRole("alert")).toContainText(
    "Product added to shopping cart.",
  );

  await page.getByRole("link", { name: "cart" }).click();

  const productRow = page.getByRole("row", {
    name: /Combination Pliers.*\$14\.15.*\$14\.15/,
  });
  await expect(productRow).toBeVisible();

  const totalRow = page.getByRole("row", { name: /Total.*\$14\.15/ });
  await expect(totalRow).toBeVisible();
});
