import { describe, expect, it } from "vitest";
import { formatCents, parseAmount, subtractCents } from "./minus";

function minus(a: string, b: string): string {
  const x = parseAmount(a);
  const y = parseAmount(b);
  if (x instanceof Error || y instanceof Error) throw new Error("ungültig");
  return formatCents(subtractCents(x, y));
}

describe("AK1 Differenz und Reihenfolge", () => {
  it("12,50 − 7,25 = 5,25", () => expect(minus("12,50", "7,25")).toBe("5,25"));
  it("7 − 10 = -3,00", () => expect(minus("7", "10")).toBe("-3,00"));
});

describe("AK2 negative Zahlen", () => {
  it("-5 − 3", () => expect(minus("-5", "3")).toBe("-8,00"));
  it("5 − -3", () => expect(minus("5", "-3")).toBe("8,00"));
  it("-1,50 − -2,50", () => expect(minus("-1,50", "-2,50")).toBe("1,00"));
  it("-0 ergibt 0", () => {
    expect(parseAmount("-0")).toBe(0n);
    expect(minus("-0", "0")).toBe("0,00");
  });
});

describe("AK3 Nachkommastellen", () => {
  it("0,3 − 0,1 = 0,20 exakt", () => expect(minus("0,3", "0,1")).toBe("0,20"));
  it("mehr als 2 Nachkommastellen ist ein Fehler", () => {
    expect(parseAmount("1,005")).toBeInstanceOf(Error);
  });
});

describe("AK4 Trennzeichen", () => {
  it("Punkt und Komma", () => expect(minus("5.5", "2,5")).toBe("3,00"));
});

describe("AK5 keine Grenze", () => {
  it("1000000000000 − 1", () => expect(minus("1000000000000", "1")).toBe("999.999.999.999,00"));
  it("über 2^53 bleibt exakt", () => {
    expect(minus("90071992547409930", "0,01")).toBe("90.071.992.547.409.929,99");
  });
});

describe("AK6 Formatierung", () => {
  it("10 − 3 = 7,00", () => expect(minus("10", "3")).toBe("7,00"));
  it("1234,5 − 0,5 = 1.234,00", () => expect(minus("1234,5", "0,5")).toBe("1.234,00"));
  it("0 − 0 = 0,00", () => expect(minus("0", "0")).toBe("0,00"));
  it("Tausenderpunkt und kleine Beträge", () => {
    expect(formatCents(123450n)).toBe("1.234,50");
    expect(formatCents(-300n)).toBe("-3,00");
    expect(formatCents(-5n)).toBe("-0,05");
  });
});

describe("AK7 ungültige Eingaben", () => {
  it.each(["", "   ", "abc", "1,5,5", "1e3", "1,005", ",5", "5,"])("%j ist ungültig", (input) => {
    const r = parseAmount(input);
    expect(r).toBeInstanceOf(Error);
    expect((r as Error).message).toBe("Bitte eine gültige Zahl eingeben.");
  });
  it("Whitespace am Rand wird abgeschnitten", () => expect(parseAmount("  7 ")).toBe(700n));
});
