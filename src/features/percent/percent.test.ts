import { describe, expect, it } from "vitest";
import { formatNumber, parseNumber, percentOf } from "./percent";

describe("parseNumber", () => {
  it("akzeptiert Komma und Punkt", () => {
    expect(parseNumber("12,5")).toBe(12.5);
    expect(parseNumber("12.5")).toBe(12.5);
  });
  it("lehnt leere Eingabe ab", () => {
    expect(parseNumber("  ")).toBeInstanceOf(Error);
  });
  it("lehnt Text ab", () => {
    expect(parseNumber("abc")).toBeInstanceOf(Error);
  });
});

describe("percentOf", () => {
  it("berechnet den Prozentwert", () => {
    expect(percentOf(20, 150)).toBe(30);
  });
  it("rundet auf 2 Nachkommastellen", () => {
    expect(percentOf(33.333, 10)).toBe(3.33);
  });
});

describe("formatNumber", () => {
  it("formatiert mit Tausenderpunkt und Dezimalkomma", () => {
    expect(formatNumber(1234.5)).toBe("1.234,50");
    expect(formatNumber(-0.5)).toBe("-0,50");
  });
});
