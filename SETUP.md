# Einrichtung der AI-Factory (PoC)

Diese Anleitung bringt den PoC in rund einer Stunde zum Laufen. Reihenfolge einhalten: Schritt 7 (Jira) braucht die Tokens aus Schritt 3.

Platzhalter: GitHub-Benutzer `davidstoeger1`, Jira `https://beyondmarketinghub.atlassian.net`, Projekt `INF`.

---

## 1. Code in die beiden Repositories pushen

```bash
# App
cd rechner-web
git init -b main
git add -A
git commit -m "Beispiel-App und AI-Factory"
git remote add origin https://github.com/davidstoeger1/rechner-web.git
git push -u origin main

# Szenarien (Repo muss PRIVAT sein)
cd ../rechner-scenarios
git init -b main
git add -A
git commit -m "Szenario-Repo"
git remote add origin https://github.com/davidstoeger1/rechner-scenarios.git
git push -u origin main
```

## 2. Einstellungen in `rechner-web`

| Wo | Einstellung |
| --- | --- |
| Settings → General → Pull Requests | **Allow auto-merge** einschalten; **Automatically delete head branches** einschalten |
| Settings → Pages → Build and deployment | Source: **GitHub Actions** |
| Settings → Actions → General | Workflow permissions: **Read repository contents** reicht (die Workflows fordern selbst an, was sie brauchen) |

Labels für Pull Requests anlegen (GitHub CLI oder unter Issues → Labels):

```bash
gh label create factory-design   --repo davidstoeger1/rechner-web --color 0E8A16 --description "Design-Entwurf zur Abnahme"
gh label create factory-impl     --repo davidstoeger1/rechner-web --color 1D76DB --description "Umsetzung, wird geprüft"
gh label create factory-revert   --repo davidstoeger1/rechner-web --color B60205 --description "Automatischer Revert"
gh label create factory-eskaliert --repo davidstoeger1/rechner-web --color D93F0B --description "Braucht einen Menschen"
```

## 3. Tokens erzeugen

| Token | Wo erzeugen | Rechte | Wohin |
| --- | --- | --- | --- |
| Claude-Token | Im Terminal: `claude setup-token` (mit deinem Team-Konto angemeldet) | – | GitHub-Secret `CLAUDE_CODE_OAUTH_TOKEN` |
| Jira-API-Token | id.atlassian.com → Sicherheit → API-Tokens (hast du schon: `ai-factory-poc`) | Deine Jira-Rechte | GitHub-Secret `JIRA_API_TOKEN` |
| `FACTORY_PAT` | GitHub → Settings → Developer settings → Fine-grained tokens | Nur Repo `rechner-web`: **Contents** Read/Write, **Pull requests** Read/Write, **Issues** Read/Write | GitHub-Secret `FACTORY_PAT` |
| `SCENARIOS_PAT` | wie oben | Nur Repo `rechner-scenarios`: **Contents** Read/Write | GitHub-Secret `SCENARIOS_PAT` |
| Jira-Dispatch-Token | wie oben | Nur Repo `rechner-web`: **Contents** Read/Write | Nur in den Jira-Regeln (Schritt 7), nicht in GitHub |

Warum ein eigenes `FACTORY_PAT`: Pull Requests und Pushes, die mit dem Standard-`GITHUB_TOKEN` erstellt werden, starten keine weiteren Workflows. Ohne PAT würden CI und Prüfungen nie laufen.

Ablaufdatum der Tokens: 90 Tage reichen für den PoC.

## 4. Secrets und Variablen in `rechner-web`

Settings → Secrets and variables → Actions

**Secrets:** `CLAUDE_CODE_OAUTH_TOKEN`, `JIRA_API_TOKEN`, `FACTORY_PAT`, `SCENARIOS_PAT`
(Alternativ zu `CLAUDE_CODE_OAUTH_TOKEN`: `ANTHROPIC_API_KEY` aus der Claude Console, z. B. mit den monatlichen API-Guthaben des Team-Plans.)

**Variables:**

| Name | Wert |
| --- | --- |
| `JIRA_BASE_URL` | `https://beyondmarketinghub.atlassian.net` |
| `JIRA_EMAIL` | E-Mail deines Atlassian-Kontos |
| `MODEL_CODE` (optional) | Standard `claude-sonnet-5-5`; für schwierige Tickets `claude-opus-5-5` |
| `MODEL_REVIEW` (optional) | Standard `claude-opus-5-5` (anderes Modell als der Coding-Agent) |

## 5. Erster Lauf ohne Jira

Actions → Workflow **deploy** → Run workflow. Danach läuft die App unter
`https://davidstoeger1.github.io/rechner-web/`. Damit sind auch die Prüf-Jobs einmal gelaufen und in Schritt 6 auswählbar.

Einen Test-PR (z. B. eine Textänderung) anlegen, damit `ci` und `codeql` einmal auf einem PR laufen.

## 6. Branch-Schutz für `main`

Settings → Rules → Rulesets → New branch ruleset

- Target: Default branch
- **Require a pull request before merging** (0 Approvals – die Freigabe macht das Review der Factory)
- **Require status checks to pass**, diese Checks hinzufügen:
  - `checks`, `test-guard`, `gitleaks` (Workflow ci)
  - `analyze` (Workflow codeql)
  - `factory/review`, `factory/scenarios` (Status der Factory; unter „Add checks“ den Namen eintippen)
- **Block force pushes**

## 7. Jira: drei Automation-Regeln

Projekteinstellungen von **INF** → Automation → Regel erstellen. In allen drei Regeln ist die Aktion **Send web request** gleich aufgebaut, nur `event_type` unterscheidet sich:

- **Web request URL:** `https://api.github.com/repos/davidstoeger1/rechner-web/dispatches`
- **HTTP method:** POST
- **Web request body:** Custom data
- **Headers:**
  - `Authorization` = `Bearer <Jira-Dispatch-Token>` (Feld als „Hidden“ markieren)
  - `Accept` = `application/vnd.github+json`
  - `X-GitHub-Api-Version` = `2022-11-28`
  - `Content-Type` = `application/json`

### Regel 1 – „AI-Factory: Start“

| Baustein | Einstellung |
| --- | --- |
| Auslöser | **Field value changed** → Feld: Labels |
| Bedingung | **JQL condition:** `labels = factory-poc AND (labels is EMPTY OR labels not in (factory-wartet-auf-kunde, factory-in-arbeit, factory-design-abnahme, factory-design-freigegeben, factory-erledigt, factory-eskaliert))` |
| Aktion | Send web request, Custom data: `{"event_type":"factory-intake","client_payload":{"issue":"{{issue.key}}"}}` |

### Regel 2 – „AI-Factory: Antwort des Kunden“

| Baustein | Einstellung |
| --- | --- |
| Auslöser | **Work item commented** |
| Bedingung | **Advanced compare condition:** `{{comment.body}}` **does not contain** `[AI-Factory]` (damit eigene Kommentare der Factory nichts auslösen) |
| If-Block 1 | **JQL condition:** `labels = factory-wartet-auf-kunde` → Send web request `{"event_type":"factory-intake","client_payload":{"issue":"{{issue.key}}"}}` |
| Else-if-Block 2 | **JQL condition:** `labels = factory-design-abnahme AND labels != factory-design-freigegeben` → Send web request `{"event_type":"factory-design-rework","client_payload":{"issue":"{{issue.key}}"}}` |

### Regel 3 – „AI-Factory: Design freigegeben“

| Baustein | Einstellung |
| --- | --- |
| Auslöser | **Field value changed** → Feld: Labels |
| Bedingung | **JQL condition:** `labels = factory-design-freigegeben AND labels = factory-design-abnahme` |
| Aktion | Send web request `{"event_type":"factory-implement","client_payload":{"issue":"{{issue.key}}"}}` |

Jede Regel nach dem Speichern mit **Turn on** aktivieren. Im Audit-Log der Regel siehst du die Antwort von GitHub: `204` heißt Erfolg.

## 8. Der Durchlauf

1. In INF ein Ticket anlegen, ohne echte Kundendaten:
   - Zusammenfassung: `Summenfunktion`
   - Beschreibung: `Ich möchte in der Web-App zwei Zahlen eingeben können und die Summe angezeigt bekommen.`
2. Label **`factory-poc`** hinzufügen → Regel 1 startet den Workflow **factory** (GitHub → Actions).
3. Der Intake-Agent stellt Rückfragen als Kommentar. Antworte mit **einem** Kommentar.
4. Spezifikation, Szenarien und Design-Entwurf entstehen. Die Screenshots hängen danach am Ticket.
5. **Freigeben:** Label `factory-design-freigegeben` hinzufügen. **Ändern:** Wunsch als Kommentar.
6. Umsetzung, Review und Validierung laufen im Pull Request. Sind beide Status grün, merged GitHub automatisch.
7. Nach dem Deployment kommt die Rückmeldung mit Link ins Ticket, Label `factory-erledigt`.

Messen pro Durchlauf: Dauer (Actions-Laufzeiten), Kosten (Zeile „Agent …“ in jeder Job-Zusammenfassung), Anzahl Eingriffe.

## 9. Wenn etwas hängt

| Symptom | Ursache und Lösung |
| --- | --- |
| Regel-Audit zeigt 401/403 von GitHub | Jira-Dispatch-Token falsch oder ohne Contents-Schreibrecht |
| Regel-Audit zeigt 422 | Body ist kein gültiges JSON; Custom data prüfen |
| Workflow `factory` startet, Job `intake` scheitert bei Jira | `JIRA_BASE_URL`/`JIRA_EMAIL` als **Variables** (nicht Secrets) gesetzt? Token gültig? |
| Agent-Schritt scheitert mit Authentifizierungsfehler | `CLAUDE_CODE_OAUTH_TOKEN` neu mit `claude setup-token` erzeugen |
| PR wird erstellt, aber `ci` läuft nicht | PR wurde nicht mit `FACTORY_PAT` erstellt, oder PAT ohne Pull-request-Rechte |
| Push scheitert mit „refusing to allow … workflow“ | `FACTORY_PAT` zusätzlich **Workflows: Read/Write** geben |
| Auto-Merge passiert nicht | „Allow auto-merge“ aus? Ein Pflicht-Check fehlt oder hat anderen Namen als im Ruleset |
| Factory dreht sich im Kreis | Nach 5 Befunden eskaliert sie (Label `factory-eskaliert` am PR); Befunde im PR lesen |
| Nutzungsgrenze des Claude-Abos erreicht | Später erneut auslösen (Label entfernen und wieder setzen) oder `ANTHROPIC_API_KEY` statt Abo nutzen |
