const NUMBER_PATTERN = /^-?\d{1,12}(?:[.,]\d{1,4})?$/;

/** Liest eine Zahl mit Komma oder Punkt als Dezimaltrenner. Gibt einen Fehler mit Text für Nutzer zurück. */
export function parseNumber(input: string): number | Error {
  const s = input.trim();
  if (s === "") return new Error("Bitte eine Zahl eingeben.");
  if (!NUMBER_PATTERN.test(s)) return new Error("Bitte eine gültige Zahl eingeben, z. B. 12,5.");
  return Number(s.replace(",", "."));
}

/** Prozentwert: wie viel sind `percent` Prozent von `base`. Auf 2 Nachkommastellen gerundet. */
export function percentOf(percent: number, base: number): number {
  return Math.round((base * percent) / 100 * 100) / 100;
}

/** Formatiert mit Punkt als Tausender- und Komma als Dezimaltrenner, z. B. 1.234,50. */
export function formatNumber(value: number): string {
  const [whole, frac] = Math.abs(value).toFixed(2).split(".");
  const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `${value < 0 ? "-" : ""}${grouped},${frac}`;
}
