import type { ComponentType } from "react";
import { HomePage } from "./features/home/HomePage";
import { MinusPage } from "./features/minus/MinusPage";
import { PercentPage } from "./features/percent/PercentPage";
import { SummePage } from "./features/summe/SummePage";

/** Pfad → Seite. Jede Seite im Menü (nav.ts) braucht hier einen Eintrag. */
export const ROUTES: Record<string, ComponentType> = {
  "/": HomePage,
  "/werkzeuge/prozent": PercentPage,
  "/werkzeuge/summe": SummePage,
  "/werkzeuge/minus": MinusPage,
};
