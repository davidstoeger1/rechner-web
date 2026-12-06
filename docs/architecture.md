# Architektur

## Überblick

Single-Page-App ohne Server. `main.tsx` rendert `App`, die aus `nav.ts` das Menü und aus `routes.tsx` die aktuelle Seite bestimmt. Navigation läuft über einen kleinen eigenen Router (`router.ts`, `Link.tsx`) ohne externe Abhängigkeit. Azure Static Web Apps leitet unbekannte Pfade auf `index.html` um (`public/staticwebapp.config.json`).

## Schichten

```
features/<name>/<name>.ts      reine Logik, keine React-Imports
features/<name>/<Name>Page.tsx Seite, nutzt nur components/ und die eigene Logik
components/                     gemeinsame Bausteine, kennen keine Features
styles/                         Tokens und globale Styles
```

Abhängigkeiten zeigen nur nach unten: Seiten dürfen Komponenten und ihre eigene Logik importieren. Features importieren nichts aus anderen Features.

## Muster für ein neues Werkzeug

Das Werkzeug „Prozent“ (`src/features/percent/`) ist die Vorlage:

- Formular mit `TextField`-Feldern in einem `div.form-grid`
- `Button type="submit"` mit Text „Berechnen“
- Prüfung erst beim Absenden; Fehler je Feld unter dem Feld
- Ergebnis in `ResultBox`, nur wenn alle Eingaben gültig sind
- Seite in `PageLayout` mit Titel und einem Satz Einleitung

## Tests

- Unit-Tests mit Vitest und Testing Library neben dem Code
- Ende-zu-Ende-Tests mit Playwright in `e2e/`; laufen gegen `BASE_URL` (Vorschau oder Produktion) oder lokal gegen `vite preview`
