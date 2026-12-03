# Ferienbudget – Hinweise für Claude

PWA ohne Build und ohne Bibliotheken: `index.html`, `style.css`, `app.js`, `seed.js`, `sw.js`, Manifest, Icons.
Datenmodell `S = {settings, trips[], entries[]}`, lokal auf dem Gerät (IndexedDB). Antworten auf Deutsch (Schweiz, «ss» statt «ß»).

## Arbeitsablauf (immer selbstständig)

Nach jeder Änderung ohne Rückfrage:
1. committen,
2. pushen,
3. Pull Request nach `main` öffnen,
4. Pull Request direkt mergen.

## Versionen

- «V-» = keine Versionsänderung.
- «Patch» = Patch-Version erhöhen.
- Die Version steht in `app.js` (`APP_VERSION`) und `sw.js` (`VERSION`) und muss in beiden gleich sein.

## Datenkorrekturen

Daten liegen nur auf dem Gerät. Korrekturen an Vorlage-Daten laufen über `seed.js`
(`SEED_ENTRIES`, `SEED_PATCHES`, `SEED_DETAIL`, `SEED_FIXES`) mit eindeutigem Schlüssel, einmalig und idempotent beim App-Start.

## Kosten

Netto wie in der Vorlage: Ausgaben minus erhaltene Eingänge (Gutschriften, Anteile Mitreisender).
