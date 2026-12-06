# INF-14903 – Summenfunktion

## Ziel

Nutzer geben in der Web-App zwei Zahlen ein und bekommen nach Klick auf „Berechnen“ deren Summe angezeigt.

## Akzeptanzkriterien

Eingabe → Anzeige. Die Summe wird mit Punkt als Tausender- und Komma als Dezimaltrenner angezeigt, immer mit 2 Nachkommastellen.

1. AK1 – Summe: Zahl 1 `12,50`, Zahl 2 `7,25`, Klick auf „Berechnen“ → Ergebnis „19,75“.
2. AK2 – Negative Zahlen: `-5` und `3` → „-2,00“. `-1,50` und `-2,50` → „-4,00“.
3. AK3 – Nachkommastellen: bis zu 2 sind erlaubt. `0,1` und `0,2` → „0,30“ (exakt, ohne Gleitkomma-Artefakte). `1,005` → Fehler (siehe AK7).
4. AK4 – Trennzeichen: Komma und Punkt werden als Dezimaltrenner akzeptiert. `1.5` und `2,5` → „4,00“.
5. AK5 – Grenze: Der Betrag jeder Eingabe darf höchstens 1 Milliarde sein. `1000000000` und `1000000000` → „2.000.000.000,00“. `-1000000000` und `-1000000000` → „-2.000.000.000,00“. `1000000000,01` → Fehler (siehe AK7).
6. AK6 – Anzeige: `1234,5` und `0,5` → „1.235,00“.
7. AK7 – Ungültige Eingabe: Bei leerem Feld, Buchstaben (`abc`), mehr als 2 Nachkommastellen (`1,005`) oder einem Betrag über 1 Milliarde erscheint unter dem betroffenen Feld „Bitte eine gültige Zahl eingeben.“ Es wird keine Summe angezeigt. Sind beide Felder ungültig, erscheint die Meldung unter beiden Feldern. Ist nur ein Feld ungültig, erscheint sie nur dort.
8. AK8 – Button: Die Summe wird erst nach Klick auf den Button „Berechnen“ berechnet und angezeigt, nicht bei jeder Eingabe.
9. AK9 – Fehler beheben: Nach einem Fehler und anschließender korrekter Eingabe zeigt ein erneuter Klick auf „Berechnen“ die Summe an, und die Fehlermeldungen sind weg.
10. AK10 – Erreichbarkeit: Die Seite ist unter `/werkzeuge/summe` erreichbar und im Menü in der Gruppe „Werkzeuge“ als „Summe“ verlinkt.

## Nicht im Umfang

- Weitere Rechenarten (Differenz, Produkt, Quotient) und mehr als zwei Summanden.
- Sofortige Aktualisierung bei jeder Eingabe (Kunde wünscht den Button).
- Tausendertrenner in der Eingabe (der Punkt gilt in der Eingabe als Dezimaltrenner).
- Speichern, Teilen oder Kopieren des Ergebnisses.

## Offene Annahmen (bitte bei Review prüfen)

- Der Kunde hat nur eine Fehlermeldung genannt. Sie gilt auch für zu viele Nachkommastellen und Beträge über 1 Milliarde. Kein eigener Text dafür.
- „Betrag bis 1 Milliarde“ wird als |Wert| ≤ 1.000.000.000 gelesen (Grenze eingeschlossen). Die Summe selbst darf dadurch bis 2 Milliarden betragen.
