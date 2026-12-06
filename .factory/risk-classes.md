# Risikoklassen

| Klasse | Typische Änderung | Was die Factory im PoC tut |
| --- | --- | --- |
| A | Text, Doku, kleine Korrektur ohne neue Logik | Automatisch bis Produktion |
| B | Neue Funktion oder Seite in dieser App, keine sensiblen Daten, kein Backend | Automatisch bis Produktion, mit Design-Abnahme durch den Kunden |
| C | Personenbezogene Daten, Speicherung, externe Schnittstellen, Backend nötig | Eskalation an einen Menschen |
| D | Sicherheit, Berechtigungen, Zahlungen | Eskalation an einen Menschen |

Im Zweifel die höhere Klasse wählen.
