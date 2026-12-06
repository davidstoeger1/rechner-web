import type { ComponentType } from "react";
import { HomePage } from "./features/home/HomePage";
import { PercentPage } from "./features/percent/PercentPage";

/** Pfad → Seite. Jede Seite im Menü (nav.ts) braucht hier einen Eintrag. */
export const ROUTES: Record<string, ComponentType> = {
  "/": HomePage,
  "/werkzeuge/prozent": PercentPage,
};
