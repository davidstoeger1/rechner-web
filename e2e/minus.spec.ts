import { expect, test } from "@playwright/test";

test("Minus über das Menü erreichen und rechnen", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("navigation", { name: "Hauptmenü" }).getByRole("link", { name: "Minus" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Minus" })).toBeVisible();

  await page.getByLabel("Zahl 1").fill("12,50");
  await page.getByLabel("Zahl 2").fill("7,25");
  await page.getByRole("button", { name: "Berechnen" }).click();

  await expect(page.getByRole("status")).toContainText("5,25");
});

test("Ungültige Eingabe zeigt Fehler unter dem Feld", async ({ page }) => {
  await page.goto("/werkzeuge/minus");
  await page.getByLabel("Zahl 1").fill("abc");
  await page.getByLabel("Zahl 2").fill("1");
  await page.getByRole("button", { name: "Berechnen" }).click();

  await expect(page.getByText("Bitte eine gültige Zahl eingeben.")).toHaveCount(1);
  await expect(page.getByRole("status")).toHaveCount(0);
});

test("Direktaufruf von /werkzeuge/minus funktioniert", async ({ page }) => {
  await page.goto("/werkzeuge/minus");
  await expect(page.getByRole("heading", { level: 1, name: "Minus" })).toBeVisible();
});
