import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { SummePage } from "./SummePage";

const MSG = "Bitte eine gültige Zahl eingeben.";

async function fill(a: string, b: string) {
  const f1 = screen.getByLabelText("Zahl 1");
  const f2 = screen.getByLabelText("Zahl 2");
  await userEvent.clear(f1);
  await userEvent.clear(f2);
  if (a) await userEvent.type(f1, a);
  if (b) await userEvent.type(f2, b);
}

const submit = () => userEvent.click(screen.getByRole("button", { name: "Berechnen" }));

describe("SummePage", () => {
  it("AK1/AK8: zeigt die Summe erst nach dem Klick", async () => {
    render(<SummePage />);
    await fill("12,50", "7,25");
    expect(screen.queryByRole("status")).toBeNull();
    await submit();
    expect(screen.getByRole("status")).toHaveTextContent("19,75");
  });

  it("AK7: Fehler unter dem Feld, kein Ergebnis", async () => {
    render(<SummePage />);
    await fill("abc", "1");
    await submit();
    const field = screen.getByLabelText("Zahl 1");
    expect(field).toHaveAttribute("aria-invalid", "true");
    expect(field).toHaveAccessibleDescription(MSG);
    expect(screen.queryByRole("status")).toBeNull();
  });

  it("AK7: Fehler nur am betroffenen Feld", async () => {
    render(<SummePage />);
    await fill("1", "1,005");
    await submit();
    expect(screen.getByLabelText("Zahl 1")).not.toHaveAttribute("aria-invalid");
    expect(screen.getByLabelText("Zahl 2")).toHaveAccessibleDescription(MSG);
    expect(screen.getAllByText(MSG)).toHaveLength(1);
  });

  it("AK7: beide Felder ungültig zeigt zwei Meldungen", async () => {
    render(<SummePage />);
    await submit();
    expect(screen.getAllByText(MSG)).toHaveLength(2);
  });

  it("AK9: Fehler beheben und erneut berechnen", async () => {
    render(<SummePage />);
    await fill("abc", "");
    await submit();
    await fill("1", "2");
    await submit();
    expect(screen.queryByText(MSG)).toBeNull();
    expect(screen.getByRole("status")).toHaveTextContent("3,00");
  });

  it("Ergebnis verschwindet nach einem Fehler", async () => {
    render(<SummePage />);
    await fill("1", "2");
    await submit();
    await fill("x", "2");
    await submit();
    expect(screen.queryByRole("status")).toBeNull();
  });
});
