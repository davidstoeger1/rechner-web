import { test, type Page } from "@playwright/test";

const ROUTE = "/werkzeuge/summe";

async function fill(page: Page, a: string, b: string) {
  await page.getByLabel("Zahl 1").fill(a);
  await page.getByLabel("Zahl 2").fill(b);
  await page.getByRole("button", { name: "Berechnen" }).click();
}

test("Screenshots Summe", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto(ROUTE);
  await page.screenshot({ path: "screens/01-leer-desktop.png", fullPage: true });

  await fill(page, "12,50", "7,25");
  await page.getByText("19,75").waitFor();
  await page.screenshot({ path: "screens/02-ergebnis-desktop.png", fullPage: true });

  await fill(page, "abc", "1,005");
  await page.getByText("Bitte eine gültige Zahl eingeben.").first().waitFor();
  await page.screenshot({ path: "screens/03-fehler-desktop.png", fullPage: true });

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(ROUTE);
  await fill(page, "12,50", "7,25");
  await page.getByText("19,75").waitFor();
  await page.screenshot({ path: "screens/04-ergebnis-mobil.png", fullPage: true });
});
