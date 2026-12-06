# Rechner – Beispiel-App mit AI-Factory (PoC)

Kleine React-App mit Rechen-Werkzeugen. Neue Funktionen entstehen vollautomatisch aus Jira-Tickets: Agents klären Anforderungen, schreiben Spezifikation, Design-Entwurf und Code, prüfen sich gegenseitig und liefern über GitHub Pages aus.

- **Einrichtung:** [SETUP.md](SETUP.md)
- **Regeln für Agents:** [AGENTS.md](AGENTS.md)
- **Architektur:** [docs/architecture.md](docs/architecture.md)
- **Live:** https://davidstoeger1.github.io/rechner-web/

## Ablauf

| Schritt | Auslöser | Workflow / Job | Modell |
| --- | --- | --- | --- |
| Intake, Rückfragen | Label `factory-poc` in Jira | `factory` / `intake` | Haiku 5.5 |
| Spezifikation | Intake „ready“ | `factory` / `spec` | Sonnet 5.5 |
| Verdeckte Szenarien | Intake „ready“ | `factory` / `scenarios` (Repo `rechner-scenarios`) | Sonnet 5.5 |
| Design-Entwurf, Screenshots nach Jira | nach Spec oder Kundenkommentar | `factory` / `design` | Sonnet 5.5 |
| Umsetzung | Label `factory-design-freigegeben` | `factory` / `implement` | `MODEL_CODE` |
| Lint, Typen, Tests, E2E, CodeQL, Gitleaks, Test-Schutz | jeder PR | `ci`, `codeql` | – |
| Review | PR mit Label `factory-impl` | `factory-pr` / `review` | `MODEL_REVIEW` |
| Validierung im Browser | PR mit Label `factory-impl` | `factory-pr` / `validate` | Sonnet 5.5 + Playwright MCP |
| Auto-Merge oder Nachbesserung | Review und Validierung fertig | `factory-pr` / `decide`, `factory` / `fix` | `MODEL_CODE` |
| Deployment, Smoke-Test, Rückmeldung | Merge auf `main` | `deploy` | Haiku 5.5 |
| Automatischer Revert | Smoke-Test rot | `deploy` / `revert` | – |

## Lokal entwickeln

```bash
npm ci
npm run dev        # http://localhost:5173
npm test           # Unit-Tests
npm run test:e2e   # Playwright (baut und startet die App selbst)
```
