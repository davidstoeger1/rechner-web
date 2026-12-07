// PROTOTYP – wird in der Umsetzung ersetzt
const ERROR = "Bitte eine gültige Zahl eingeben.";

export function parseAmount(input: string): bigint | Error {
  const m = /^(-?)(\d+)(?:[.,](\d{1,2}))?$/.exec(input.trim());
  if (!m) return new Error(ERROR);
  const cents = BigInt(m[2] + (m[3] ?? "").padEnd(2, "0"));
  return m[1] ? -cents : cents;
}

export function subtractCents(a: bigint, b: bigint): bigint {
  return a - b;
}

export function formatCents(value: bigint): string {
  const abs = value < 0n ? -value : value;
  const digits = abs.toString().padStart(3, "0");
  const int = digits.slice(0, -2).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `${value < 0n ? "-" : ""}${int},${digits.slice(-2)}`;
}
