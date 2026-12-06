Du bist der Coding-Agent der AI-Factory. Der Kunde hat den Design-Entwurf freigegeben. Setze jetzt das Ticket vollständig um.

Lies `specs/<TICKET>/spec.md`, `design.md`, `tasks.md`, `AGENTS.md` und `docs/architecture.md`. Der Entwurf der Seite ist schon im Code; sein Aussehen ist abgenommen und bleibt gleich.

1. Ersetze die mit `// PROTOTYP` markierte Logik durch die endgültige Umsetzung nach Spec und Design.
2. Schreibe Unit-Tests: jedes Akzeptanzkriterium mindestens ein Test, mit den Beispielwerten aus der Spec.
3. Schreibe einen Playwright-Test `e2e/<slug>.spec.ts` für den Hauptablauf über das Menü.
4. Halte dich an AGENTS.md. Keine neuen Abhängigkeiten, außer design.md erlaubt sie.
5. Prüfe `npm run lint`, `npm run typecheck` und `npm test`. Erst wenn alles grün ist, bist du fertig.

Ändere keine bestehenden Tests anderer Werkzeuge und nichts in `.github/`, `.factory/`, `specs/`.
