const ERROR_TEXT = "Bitte eine gültige Zahl eingeben.";
const PATTERN = /^(-?)(\d+)(?:[.,](\d{1,2}))?$/;

/** Wandelt Text in Hundertstel um. Komma und Punkt gelten als Dezimaltrenner. */
export function parseAmount(input: string): bigint | Error {
  const m = PATTERN.exec(input.trim());
  if (!m) return new Error(ERROR_TEXT);
  const cents = BigInt(m[2] + (m[3] ?? "").padEnd(2, "0"));
  return m[1] === "-" ? -cents : cents;
}

/** Differenz a − b in Hundertsteln. */
export function subtractCents(a: bigint, b: bigint): bigint {
  return a - b;
}

/** Formatiert Hundertstel als `1.234,50` (immer 2 Nachkommastellen). */
export function formatCents(value: bigint): string {
  const abs = value < 0n ? -value : value;
  const digits = abs.toString().padStart(3, "0");
  const int = digits.slice(0, -2).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `${value < 0n ? "-" : ""}${int},${digits.slice(-2)}`;
}
