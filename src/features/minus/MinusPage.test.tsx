import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { MinusPage } from "./MinusPage";

const MSG = "Bitte eine gültige Zahl eingeben.";

async function fill(a: string, b: string) {
  if (a) await userEvent.type(screen.getByLabelText("Zahl 1"), a);
  if (b) await userEvent.type(screen.getByLabelText("Zahl 2"), b);
}
const submit = () => userEvent.click(screen.getByRole("button", { name: "Berechnen" }));

describe("MinusPage", () => {
  it("zeigt das Ergebnis erst nach Klick (AK1, AK8)", async () => {
    render(<MinusPage />);
    await fill("12,50", "7,25");
    expect(screen.queryByRole("status")).toBeNull();
    await submit();
    expect(screen.getByRole("status")).toHaveTextContent("5,25");
  });

  it("zeigt Fehler unter dem Feld und kein Ergebnis (AK7)", async () => {
    render(<MinusPage />);
    await fill("abc", "1");
    await submit();
    const field = screen.getByLabelText("Zahl 1");
    expect(field).toHaveAttribute("aria-invalid", "true");
    expect(field).toHaveAccessibleDescription(MSG);
    expect(screen.getByLabelText("Zahl 2")).not.toHaveAttribute("aria-invalid", "true");
    expect(screen.queryByRole("status")).toBeNull();
  });

  it("zeigt bei zwei Fehlern beide Meldungen (AK7)", async () => {
    render(<MinusPage />);
    await fill("", "1,005");
    await submit();
    expect(screen.getAllByText(MSG)).toHaveLength(2);
    expect(screen.queryByRole("status")).toBeNull();
  });

  it("Fehler beheben und erneut berechnen (AK9)", async () => {
    render(<MinusPage />);
    await fill("abc", "3");
    await submit();
    await userEvent.clear(screen.getByLabelText("Zahl 1"));
    await userEvent.type(screen.getByLabelText("Zahl 1"), "10");
    await submit();
    expect(screen.queryByText(MSG)).toBeNull();
    expect(screen.getByRole("status")).toHaveTextContent("7,00");
  });
});
