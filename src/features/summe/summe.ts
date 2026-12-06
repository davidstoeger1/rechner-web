// PROTOTYP – wird in der Umsetzung ersetzt
const ERROR = "Bitte eine gültige Zahl eingeben.";
const LIMIT = 100_000_000_000n;

/** Text → Hundertstel als bigint, oder Error. */
export function parseAmount(input: string): bigint | Error {
  const text = input.trim();
  if (!/^-?\d{1,10}(?:[.,]\d{1,2})?$/.test(text)) return new Error(ERROR);
  const negative = text.startsWith("-");
  const [int, frac = ""] = text.replace("-", "").split(/[.,]/);
  const cents = BigInt(int) * 100n + BigInt(frac.padEnd(2, "0"));
  if (cents > LIMIT) return new Error(ERROR);
  return negative ? -cents : cents;
}

export function sumCents(a: bigint, b: bigint): bigint {
  return a + b;
}

/** Hundertstel → "1.234,50". */
export function formatCents(value: bigint): string {
  const negative = value < 0n;
  const abs = negative ? -value : value;
  const int = (abs / 100n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  const frac = (abs % 100n).toString().padStart(2, "0");
  return `${negative ? "-" : ""}${int},${frac}`;
}
