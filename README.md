# 🎲 Das Kampagnen-Orakel

Ein Quiz im Stil von Testedich.de für unsere D&D-Runde: 15 Fragen (sachlich oder rollenspielerisch), danach eine Top 5 passender 5e-Kampagnen und ein Kampagnenprofil mit Schlagworten. Das Ergebnis lässt sich als Bild teilen, z. B. per WhatsApp.

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Grundgerüst der Seite |
| `style.css` | Aussehen |
| `data.js` | **Kampagnen, Fragen und Themen** – hier wird inhaltlich bearbeitet |
| `app.js` | Quiz-Logik, Auswertung, Teilen-Bild |
| `bg-taverne.svg` | Tavernen-Hintergrundbild |

## Auf GitHub Pages veröffentlichen

1. Auf GitHub ein neues Repository anlegen, z. B. `kampagnen-quiz` (Public).
2. **Add file → Upload files**, die fünf Dateien oben (plus diese README) hochladen und committen.
3. **Settings → Pages** öffnen, unter *Build and deployment* bei *Source* „Deploy from a branch“ wählen, Branch `main` und Ordner `/ (root)`, dann **Save**.
4. Nach ein bis zwei Minuten ist das Quiz unter `https://<dein-github-name>.github.io/kampagnen-quiz/` erreichbar. Diesen Link in die Gruppe schicken.

## Teilen-Funktion

- **Handy (Android/iPhone):** „Als Bild teilen“ öffnet das normale Teilen-Menü, dort WhatsApp auswählen.
- **PC:** Das Bild wird heruntergeladen und kann dann angehängt werden.
- Das Teilen funktioniert nur über die echte `https://`-Adresse (GitHub Pages), nicht beim lokalen Öffnen der Datei.

## Kampagnen anpassen

In `data.js` hat jede Kampagne Werte von 1–3 für Freiheit, Kampf, Rollenspiel, Erkundung, Düsternis, Tödlichkeit, Magie und Länge, dazu gewichtete Themen-Tags und `fit` (passt zu Stufe 5–6: 2 = direkt, 1 = mit Anpassung, 0 = eigentlich ab Stufe 1). Neue Kampagnen einfach nach demselben Muster in die Liste `CAMPAIGNS` einfügen.

Hinweis: Die Seite sammelt keine Ergebnisse zentral – alles bleibt auf dem Gerät der Person, die das Quiz macht.

## Buchempfehlungen für Konzepte

Bei Ergebnissen ohne feste Kampagne (Sandbox, West Marches usw.) zeigt das Quiz ausklappbar die 3 offiziellen Bücher, die am besten zu den Antworten passen. Die Kandidaten pro Konzept stehen am Ende von `data.js` in `CONCEPT_PICKS`, zusätzliche Quellenbücher in `EXTRA_BOOKS`.

## Eigenes Hintergrundbild

Das Tavernenbild ist eine selbst gezeichnete SVG-Datei. Wer lieber ein echtes Foto oder Gemälde möchte: Bild hochladen (z. B. `taverne.jpg`) und in `style.css` `bg-taverne.svg` durch den neuen Dateinamen ersetzen.
