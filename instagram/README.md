# Coach Mic: Faceless-Instagram-Kanal

Alles, was der Kanal braucht, liegt in diesem Ordner: Strategie, Brand, Content für 4 Wochen und fertig gerenderte Grafiken und Reels.

| Datei | Inhalt |
|---|---|
| [STRATEGIE.md](STRATEGIE.md) | Positionierung, Zielgruppe, Rhythmus, Wachstumshebel, Funnel, KPIs, Einschätzung |
| [BRAND.md](BRAND.md) | Farben, Schriften, Typografie, Formate, Stimme |
| [KALENDER.md](KALENDER.md) | Posting-Plan ab 04.01.2027 mit Links zu allen Dateien |
| `content/posts.json` | 18 Feed-Posts (Karussells und Einzelbilder) mit Caption und Hashtags |
| `content/reels.json` | 12 Reels (Text-Reels) mit Caption und Audio-Hinweis |
| `output/feed/<id>/` | Fertige Slides `01.jpg …` plus `caption.txt` |
| `output/reels/<id>/` | Fertiges `.mp4`, `cover.jpg`, `caption.txt`, `skript.md` |
| `output/profile/` | Profilbild und 5 Highlight-Cover |
| `../links.html` | Link-in-Bio-Seite (Bücher und Blog) |

## Posten (manuell, ca. 2 Minuten pro Post)

1. Ordner aus `KALENDER.md` öffnen
2. **Karussell:** Slides `01.jpg …` in der richtigen Reihenfolge hochladen
   **Reel:** `.mp4` hochladen, `cover.jpg` als Titelbild wählen und **Trending Audio aus der App drauflegen** (Lautstärke niedrig)
3. Text aus `caption.txt` kopieren und einfügen
4. In der ersten Stunde nach dem Posten auf Kommentare antworten

## Neue Inhalte erstellen

Alle Inhalte stehen als Daten in `content/*.json`. Einen neuen Post anlegen (oder Claude anlegen lassen), dann:

```bash
cd instagram
npm install                       # einmalig (Playwright)
npx playwright install chromium   # einmalig
node tools/render.mjs             # alles neu rendern
node tools/render.mjs feed 019    # nur Post 019
node tools/render.mjs reels       # nur Reels (braucht ffmpeg)
```

Slide-Typen: `cover`, `text`, `list`, `compare` (Statt/Besser), `drill` (Taktik-Diagramm), `statement`, `cta` (optional mit Buchcover `book: 1–6`).
Handle, Farben und Startdatum: `config.json`. Danach einmal neu rendern, dann ändert sich das überall.

## Offene Punkte (brauche ich von dir)

- [ ] Instagram-Account anlegen (Handle siehe Strategie), auf **Creator-Konto** umstellen
- [ ] Amazon-Links der 6 Bücher in `../links.html` eintragen (stehen aktuell auf `#`)
- [ ] GitHub Pages aktivieren (Repo → Settings → Pages → Branch `main`, Ordner `/`), damit `links.html` online geht
- [ ] Optional: Instagram über Composio verbinden, dann kann Claude die Posts selbst veröffentlichen
- [ ] Echte Geschichten aus dem Training (2–3 Sätze per Sprachnachricht reicht), damit der Kanal mehr Persönlichkeit bekommt
