# Design INF-14903 – Summe

route: `/werkzeuge/summe`
Menüeintrag: „Summe“ in der Gruppe „Werkzeuge“ von `src/nav.ts`, nach „Prozent“.

## Aufbau der Seite

Vorlage ist `src/features/percent/PercentPage.tsx`.

- `PageLayout` mit Titel „Summe“ und Einleitung „Berechnet die Summe aus zwei Zahlen. Erlaubt sind bis zu 2 Nachkommastellen und Beträge bis 1 Milliarde.“
- `<form onSubmit noValidate>` mit `div.form-grid`:
  - `TextField` id `a`, Label „Zahl 1“, `inputMode="decimal"`, `error` unter dem Feld
  - `TextField` id `b`, Label „Zahl 2“, `inputMode="decimal"`, `error` unter dem Feld
- `Button type="submit"` mit Text „Berechnen“
- `ResultBox` mit Label „Summe“, nur sichtbar, wenn beide Eingaben gültig sind
- Prüfung erst beim Absenden. Bei einem Fehler wird das Ergebnis ausgeblendet.

## Technische Kernentscheidung

Rechnen in Hundertsteln als `bigint` (AGENTS.md Regel 2). Der Text wird per Regex `^-?\d{1,10}(?:[.,]\d{1,2})?$` geprüft und direkt in Hundertstel umgewandelt, ohne Umweg über `number`. Danach wird gegen ±100.000.000.000n Hundertstel (1 Milliarde) geprüft. Die Summe ist eine `bigint`-Addition und wird mit eigener Funktion als `1.234,50` formatiert.

Verworfen:
- `parseNumber`/`formatNumber` aus `percent` wiederverwenden: Features dürfen nichts aus anderen Features importieren. Außerdem erlaubt `parseNumber` 4 Nachkommastellen und rechnet mit Gleitkomma.
- `number` mit Rundung (`Math.round(x*100)/100`): 0,1 + 0,2 und ähnliche Fälle sind nicht exakt.
- Gemeinsames Modul in `src/` anlegen: nicht nötig für ein Werkzeug, würde die Struktur ändern.
- Eigene Fehlertexte je Fehlerart: Der Kunde hat einen Text vorgegeben.

## Logik (`summe.ts`, reine Funktionen, keine React-Imports)

- `parseAmount(input: string): bigint | Error` – Hundertstel. Fehlertext „Bitte eine gültige Zahl eingeben.“ bei leer, ungültig, mehr als 2 Nachkommastellen oder |Wert| > 1 Milliarde. Whitespace am Rand wird abgeschnitten. `-0` ergibt `0n`.
- `sumCents(a: bigint, b: bigint): bigint`
- `formatCents(value: bigint): string` – z. B. `-200000000000n` → „-2.000.000.000,00“.

## Dateien

Neu:
- `src/features/summe/summe.ts`
- `src/features/summe/summe.test.ts`
- `src/features/summe/SummePage.tsx`
- `src/features/summe/SummePage.test.tsx`
- `e2e/summe.spec.ts`

Geändert:
- `src/nav.ts` – Eintrag „Summe“
- `src/routes.tsx` – `"/werkzeuge/summe": SummePage`

Keine eigenen Farben oder Pixelabstände, keine neuen CSS-Dateien.

## Neue npm-Abhängigkeiten

keine
