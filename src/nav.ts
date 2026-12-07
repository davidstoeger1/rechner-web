export type NavItem = { label: string; path: string };
export type NavGroup = { group: string; items: NavItem[] };

/** Menü der App. Neue Werkzeuge werden in der Gruppe "Werkzeuge" ergänzt. */
export const NAV: NavGroup[] = [
  { group: "Allgemein", items: [{ label: "Start", path: "/" }] },
  {
    group: "Werkzeuge",
    items: [
      { label: "Prozent", path: "/werkzeuge/prozent" },
      { label: "Summe", path: "/werkzeuge/summe" },
      { label: "Minus", path: "/werkzeuge/minus" },
    ],
  },
];
