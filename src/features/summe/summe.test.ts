import { describe, expect, it } from "vitest";
import { formatCents, parseAmount, sumCents } from "./summe";

const MSG = "Bitte eine gültige Zahl eingeben.";

function sum(a: string, b: string): string {
  const x = parseAmount(a);
  const y = parseAmount(b);
  if (x instanceof Error || y instanceof Error) throw new Error("ungültig");
  return formatCents(sumCents(x, y));
}

describe("summe", () => {
  it("AK1: 12,50 + 7,25 = 19,75", () => expect(sum("12,50", "7,25")).toBe("19,75"));

  it("AK2: negative Zahlen", () => {
    expect(sum("-5", "3")).toBe("-2,00");
    expect(sum("-1,50", "-2,50")).toBe("-4,00");
  });

  it("AK3: exakt ohne Gleitkomma-Artefakte", () => expect(sum("0,1", "0,2")).toBe("0,30"));

  it("AK3/AK7: mehr als 2 Nachkommastellen ist ein Fehler", () => {
    expect(parseAmount("1,005")).toBeInstanceOf(Error);
  });

  it("AK4: Punkt und Komma als Dezimaltrenner", () => expect(sum("1.5", "2,5")).toBe("4,00"));

  it("AK5: Grenze ±1 Milliarde ist gültig", () => {
    expect(sum("1000000000", "1000000000")).toBe("2.000.000.000,00");
    expect(sum("-1000000000", "-1000000000")).toBe("-2.000.000.000,00");
  });

  it("AK5/AK7: Betrag über 1 Milliarde ist ein Fehler", () => {
    expect(parseAmount("1000000000,01")).toBeInstanceOf(Error);
    expect(parseAmount("-1000000000,01")).toBeInstanceOf(Error);
  });

  it("AK6: Formatierung mit Tausenderpunkt", () => expect(sum("1234,5", "0,5")).toBe("1.235,00"));

  it.each(["", "   ", "abc", "1,5,5", "1e3", "-", ",5", "1,"])("AK7: %j ist ein Fehler mit Text", (input) => {
    const r = parseAmount(input);
    expect(r).toBeInstanceOf(Error);
    expect((r as Error).message).toBe(MSG);
  });

  it("schneidet Whitespace am Rand ab", () => expect(parseAmount("  12,5 ")).toBe(1250n));

  it("-0 ergibt 0,00", () => {
    expect(parseAmount("-0")).toBe(0n);
    expect(sum("-0", "0")).toBe("0,00");
  });

  it("formatiert kleine negative Werte", () => expect(formatCents(-5n)).toBe("-0,05"));
});
