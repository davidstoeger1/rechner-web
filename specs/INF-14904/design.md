# Design INF-14904 – Minus

route: `/werkzeuge/minus`
Menüeintrag: „Minus“ in der Gruppe „Werkzeuge“ von `src/nav.ts`, nach „Summe“.

## Aufbau der Seite

Vorlage ist `src/features/percent/PercentPage.tsx` (und die gleich aufgebaute Seite `summe`).

- `PageLayout` mit Titel „Minus“ und Einleitung „Zieht die zweite Zahl von der ersten ab. Erlaubt sind negative Zahlen und bis zu 2 Nachkommastellen.“
- `<form onSubmit noValidate>` mit `div.form-grid`:
  - `TextField` id `a`, Label „Zahl 1“, `inputMode="decimal"`, `error` unter dem Feld
  - `TextField` id `b`, Label „Zahl 2“, `inputMode="decimal"`, `error` unter dem Feld
- `Button type="submit"` mit Text „Berechnen“
- `ResultBox` mit Label „Ergebnis“, nur sichtbar, wenn beide Eingaben gültig sind
- Prüfung erst beim Absenden. Bei einem Fehler wird das Ergebnis ausgeblendet.

## Technische Kernentscheidung

Rechnen in Hundertsteln als `bigint` (AGENTS.md Regel 2). Der Text wird per Regex `^-?\d+(?:[.,]\d{1,2})?$` geprüft und direkt in Hundertstel umgewandelt, ohne Umweg über `number`. Die Differenz ist eine `bigint`-Subtraktion und wird mit eigener Funktion als `1.234,50` formatiert. `bigint` hat keine feste Größengrenze und erfüllt damit „keine Grenze außer dem technisch Möglichen“ ohne Genauigkeitsverlust.

Verworfen:
- `number` mit Rundung: `0,3 − 0,1` und ähnliche Fälle sind nicht exakt; ab 2^53 Hundertsteln gehen Stellen verloren.
- Funktionen aus `percent` oder `summe` wiederverwenden: Features dürfen nichts aus anderen Features importieren (`docs/architecture.md`).
- Gemeinsames Modul in `src/` anlegen: nicht nötig für ein Werkzeug, würde die Struktur ändern.
- Künstliche Obergrenze: vom Kunden nicht gewünscht.

## Logik (`minus.ts`, reine Funktionen, keine React-Imports)

- `parseAmount(input: string): bigint | Error` – Hundertstel. Fehlertext „Bitte eine gültige Zahl eingeben.“ bei leer, ungültig oder mehr als 2 Nachkommastellen. Whitespace am Rand wird abgeschnitten. `-0` ergibt `0n`.
- `subtractCents(a: bigint, b: bigint): bigint` – `a - b`.
- `formatCents(value: bigint): string` – z. B. `-300n` → „-3,00“, `123450n` → „1.234,50“.

## Dateien

Neu:
- `src/features/minus/minus.ts`
- `src/features/minus/minus.test.ts`
- `src/features/minus/MinusPage.tsx`
- `src/features/minus/MinusPage.test.tsx`
- `e2e/minus.spec.ts`

Geändert:
- `src/nav.ts` – Eintrag „Minus“
- `src/routes.tsx` – `"/werkzeuge/minus": MinusPage`

Keine eigenen Farben oder Pixelabstände, keine neuen CSS-Dateien.

## Neue npm-Abhängigkeiten

keine
