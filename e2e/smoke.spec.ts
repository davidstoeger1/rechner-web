import { expect, test } from "@playwright/test";

// Smoke-Test nach jedem Produktions-Deployment: Startseite lädt, Menü ist da, keine JS-Fehler.
// Relative URL ("./"), damit der Test auch unter einem Unterpfad wie /rechner-web/ funktioniert.
test("@smoke Startseite lädt ohne Fehler", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("./");
  await expect(page.getByRole("navigation", { name: "Hauptmenü" })).toBeVisible();
  expect(errors).toEqual([]);
});
