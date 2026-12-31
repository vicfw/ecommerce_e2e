import { expect, test } from "@playwright/test";
import { loginAdmin } from "../helpers";

test("admin catalog removes color images and supports leaf categories", async ({ browser }) => {
  const context = await browser.newContext({
    viewport: { width: 1280, height: 720 },
  });
  const page = await context.newPage();

  await loginAdmin(page);
  await expect(page.getByRole("link", { name: "Color Images" })).toHaveCount(0);
  await page.getByRole("link", { name: "Categories" }).click();
  await page.getByRole("link", { name: "Create" }).click();
  await page.getByLabel("Category Level").click();
  await page.getByRole("option", { name: "Leaf (Level 4)" }).click();

  await expect(page.getByLabel("Subchild Category")).toBeVisible();
  await context.close();
});
