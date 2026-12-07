# INF-14904 – Minus-Funktion

## Ziel

Nutzer geben in der Web-App zwei Zahlen ein und bekommen nach Klick auf „Berechnen“ das Ergebnis „Zahl 1 minus Zahl 2“ angezeigt.

## Akzeptanzkriterien

Eingabe → Anzeige. Die Differenz wird mit Punkt als Tausender- und Komma als Dezimaltrenner angezeigt, immer mit 2 Nachkommastellen. Die zweite Zahl wird von der ersten abgezogen.

1. AK1 – Differenz: Zahl 1 `12,50`, Zahl 2 `7,25`, Klick auf „Berechnen“ → Ergebnis „5,25“. Reihenfolge: Zahl 1 `7` und Zahl 2 `10` → „-3,00“.
2. AK2 – Negative Zahlen: `-5` und `3` → „-8,00“. `5` und `-3` → „8,00“. `-1,50` und `-2,50` → „1,00“.
3. AK3 – Nachkommastellen: bis zu 2 sind erlaubt, exakt ohne Gleitkomma-Artefakte. `0,3` und `0,1` → „0,20“. `1,005` → Fehler (siehe AK7).
4. AK4 – Trennzeichen: Komma und Punkt werden als Dezimaltrenner akzeptiert. `5.5` und `2,5` → „3,00“.
5. AK5 – Keine feste Grenze: Es gibt keine obere oder untere Grenze für die Zahlen außer dem technisch Möglichen. `1000000000000` und `1` → „999.999.999.999,00“.
6. AK6 – Anzeige: Das Ergebnis hat immer zwei Nachkommastellen. `10` und `3` → „7,00“. `1234,5` und `0,5` → „1.234,00“. `0` und `0` → „0,00“.
7. AK7 – Ungültige Eingabe: Bei leerem Feld, Text statt Zahl (`abc`) oder mehr als 2 Nachkommastellen (`1,005`) erscheint unter dem betroffenen Feld eine kurze Fehlermeldung „Bitte eine gültige Zahl eingeben.“ Es wird kein Ergebnis angezeigt. Sind beide Felder ungültig, erscheint die Meldung unter beiden Feldern. Ist nur ein Feld ungültig, erscheint sie nur dort.
8. AK8 – Button: Das Ergebnis wird erst nach Klick auf den Button „Berechnen“ berechnet und angezeigt, nicht bei jeder Eingabe.
9. AK9 – Fehler beheben: Nach einem Fehler und anschließender korrekter Eingabe zeigt ein erneuter Klick auf „Berechnen“ das Ergebnis an, und die Fehlermeldungen sind weg.
10. AK10 – Erreichbarkeit: Die Seite ist unter `/werkzeuge/minus` erreichbar und im Menü in der Gruppe „Werkzeuge“ als „Minus“ verlinkt.

## Nicht im Umfang

- Weitere Rechenarten und mehr als zwei Zahlen.
- Speichern, Exportieren, Teilen oder Kopieren des Ergebnisses (nur anzeigen, die App hat kein Backend).
- Sofortige Aktualisierung bei jeder Eingabe.
- Tausendertrenner in der Eingabe (der Punkt gilt in der Eingabe als Dezimaltrenner).

## Offene Annahmen (bitte bei Review prüfen)

- Der Kunde hat „alles wie vorgeschlagen“ bestätigt. Der Wortlaut der Fehlermeldung und der Button „Berechnen“ stammen aus dem bestehenden Muster (Werkzeug „Summe“), nicht vom Kunden.
- „Keine feste Grenze“ wird so umgesetzt, dass die Länge der Zahl nicht begrenzt wird (Rechnen mit `bigint`).
