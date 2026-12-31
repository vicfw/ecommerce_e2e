import { expect, test } from "@playwright/test";
import { loginAdmin } from "../helpers";

test("admin importer controls are visible", async ({ browser }) => {
  const context = await browser.newContext({
    viewport: { width: 1280, height: 720 },
  });
  const page = await context.newPage();

  await loginAdmin(page);
  await page.getByRole("link", { name: "Importer" }).click();

  await expect(page.getByRole("heading", { name: "Product Importer" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Zooclick" })).toBeVisible();
  await expect(page.getByText("Active", { exact: true })).toBeVisible();
  await expect(page.getByLabel("Markup (Toman)")).toHaveValue("30000");
  await expect(page.getByRole("button", { name: "Sync Price & Stock" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Full Sync" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Categories Only" })).toBeVisible();
  await expect(page.getByRole("heading", { name: /Recent Sync Runs/ })).toBeVisible();
  await expect(page.getByRole("heading", { name: /Unresolved Quarantine/ })).toBeVisible();

  await context.close();
});
