import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { PercentPage } from "./PercentPage";

describe("PercentPage", () => {
  it("zeigt den Prozentwert an", async () => {
    render(<PercentPage />);
    await userEvent.type(screen.getByLabelText("Prozentsatz (%)"), "20");
    await userEvent.type(screen.getByLabelText("Grundwert"), "150");
    await userEvent.click(screen.getByRole("button", { name: "Berechnen" }));
    expect(screen.getByRole("status")).toHaveTextContent("30,00");
  });

  it("zeigt einen Fehler unter dem Feld und kein Ergebnis", async () => {
    render(<PercentPage />);
    await userEvent.type(screen.getByLabelText("Prozentsatz (%)"), "abc");
    await userEvent.type(screen.getByLabelText("Grundwert"), "150");
    await userEvent.click(screen.getByRole("button", { name: "Berechnen" }));
    const field = screen.getByLabelText("Prozentsatz (%)");
    expect(field).toHaveAttribute("aria-invalid", "true");
    expect(field).toHaveAccessibleDescription("Bitte eine gültige Zahl eingeben, z. B. 12,5.");
    expect(screen.queryByRole("status")).toBeNull();
  });
});
