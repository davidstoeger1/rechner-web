import { test } from "@playwright/test";

const ROUTE = "/werkzeuge/minus";

test("Screenshots Minus", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto(ROUTE);
  await page.screenshot({ path: "screens/01-leer-desktop.png", fullPage: true });

  await page.getByLabel("Zahl 1").fill("12,50");
  await page.getByLabel("Zahl 2").fill("7,25");
  await page.getByRole("button", { name: "Berechnen" }).click();
  await page.screenshot({ path: "screens/02-ergebnis-desktop.png", fullPage: true });

  await page.getByLabel("Zahl 1").fill("abc");
  await page.getByLabel("Zahl 2").fill("1,005");
  await page.getByRole("button", { name: "Berechnen" }).click();
  await page.screenshot({ path: "screens/03-fehler-desktop.png", fullPage: true });

  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByLabel("Zahl 1").fill("12,50");
  await page.getByLabel("Zahl 2").fill("7,25");
  await page.getByRole("button", { name: "Berechnen" }).click();
  await page.screenshot({ path: "screens/04-ergebnis-mobil.png", fullPage: true });
});
