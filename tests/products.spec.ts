import { test, expect } from "@playwright/test";

const API_BASE_URL = "https://api.practicesoftwaretesting.com";
const API_HEADERS = { Accept: "application/json" };

test("GET /products returns the first page of products", async ({ request }) => {
  const response = await request.get(`${API_BASE_URL}/products`, {
    headers: API_HEADERS,
  });

  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body.current_page).toBe(1);
  expect(Array.isArray(body.data)).toBe(true);
  expect(body.data.length).toBeGreaterThan(0);

  for (const product of body.data) {
    expect(typeof product.name).toBe("string");
    expect(product.name.trim().length).toBeGreaterThan(0);
    expect(typeof product.price).toBe("number");
    expect(product.price).toBeGreaterThan(0);
  }
});