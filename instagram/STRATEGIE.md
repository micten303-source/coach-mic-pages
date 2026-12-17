# Coach Mic: Strategie für einen Faceless-Instagram-Kanal

## 1. Positionierung in einem Satz

**Coach Mic ist der Praxis-Kanal für Jugend- und Amateurtrainer: Übungen mit Diagramm, Coaching-Sätze, die ankommen, und Klartext zu Eltern und Mannschaftsführung. Ohne Gesicht, ohne Floskeln.**

Faceless heißt: Michael ist nie im Bild. Die Marke erkennt man an Design, Stimme und Haltung. Der Look kommt von den 6 KDP-Büchern (fast schwarz, Lime-Grün, Spielfeld-Linien). So zahlt jeder Post auf die Bücher ein.

## 2. Zielgruppe (nach Priorität)

| # | Wer | Was die Leute wollen | Was sie bei uns machen |
|---|---|---|---|
| 1 | Jugendtrainer (G- bis A-Jugend), oft Ehrenamt, oft Väter | Fertige Übungen, wenig Vorbereitungszeit, Sicherheit im Umgang mit Kindern und Eltern | **Speichern** |
| 2 | Eltern von Jugendspielern | Wissen, wie sie ihr Kind unterstützen | **Teilen** (in die WhatsApp-Elterngruppe) |
| 3 | Amateurtrainer der Herren und Damen, Jugendleiter | Führung, Taktik, Organisation | **Folgen** und **Kommentieren** |

Darauf baut alles auf: **Trainer speichern, Eltern teilen.** Shares per DM bringen Reichweite bei Leuten, die uns noch nicht folgen (meine Einschätzung, die Gewichtung im Algorithmus legt Instagram nicht offen). Deshalb hat jede Eltern-Grafik den Aufruf „Schick das in deine Elterngruppe“.

## 3. Content-Säulen

| Säule | Anteil | Format | Ziel |
|---|---|---|---|
| Übungen mit Diagramm | 30 % | Karussell + Reel | Speichern, Expertenstatus |
| Coaching & Mannschaftsführung | 25 % | Karussell (Statt/Besser) + Reel | Speichern, Teilen unter Trainern |
| Eltern & Verein | 20 % | Karussell + Reel | Teilen, Reichweite außerhalb der Bubble |
| Klartext (ein Satz) | 15 % | Einzelbild | Teilen, Kommentare, Haltung |
| Bücher und Produkte | 10 % | CTA-Slide am Ende, eigene Posts ab Woche 5 | Verkäufe |

Die Taktik-Diagramme sind unser **Alleinstellungsmerkmal**: Ein Faceless-Kanal braucht etwas, das man sofort wiedererkennt. Viele Trainer-Accounts zeigen Handyvideos vom Platz. Wir zeigen saubere, einheitliche Diagramme.

## 4. Rhythmus (ab Mo, 04.01.2027)

| Tag | Format | Inhalt |
|---|---|---|
| Mo | Karussell | Übung der Woche |
| Di | Reel | Training oder Übung kurz |
| Mi | Karussell | Coaching & Führung |
| Do | Reel | Coaching, Eltern oder Kinderfußball |
| Fr | Karussell | Eltern & Verein |
| Sa | Reel | Eltern, Taktik oder Entwicklung |
| So | Einzelbild | Klartext |

**Zum Start:** Am 04.01. gehen drei Posts raus, damit das Profil nicht leer wirkt. Post 001 „Start hier“ wird angepinnt.
**Uhrzeiten:** Feed um 18:30, Reels um 12:15. Das sind Startwerte: Trainer schauen abends nach der Arbeit und in der Mittagspause aufs Handy. Nach 4 Wochen stellen wir die Zeiten nach den echten Insights um.

Das sind 7 Posts pro Woche. Mehr schafft man ohne Qualitätsverlust nicht, und weniger reicht in der Startphase nicht für genug Daten.

## 5. Wachstumshebel (nach Wirkung sortiert)

1. **Reels für Reichweite, Karussells für Bindung.** Leute, die uns noch nicht kennen, erreichen wir über Reels. Karussells bringen Speicherungen und Follower.
2. **Hook in den ersten 1–2 Sekunden.** Jedes Reel fängt mit einer klaren Aussage oder Frage an, ohne Intro und ohne Logo-Animation.
3. **Trending Audio in der App drauflegen.** Die MP4s haben absichtlich eine stille Tonspur. Musik aus der Instagram-Audiothek kann nur in der App dazukommen (Rechte!).
4. **Kommentare anstoßen und beantworten.** Jede Caption endet mit einer konkreten Frage. Kommentare in der ersten Stunde nach dem Posten beantworten.
5. **15 Minuten am Tag mit anderen interagieren.** Gute Kommentare unter größeren Trainer-, Vereins- und Kinderfußball-Accounts schreiben, keine Emoji-Spam-Kommentare. Am Anfang bringt das die meisten Profilbesuche.
6. **Collabs.** Ab Woche 3 Collab-Posts (beide Accounts als Autor) mit Vereinen, Jugendabteilungen und Trainer-Accounts anfragen. Das eigene Netzwerk vom SV Frömmersbach ist der erste Kandidat.
7. **Keyword-SEO statt Hashtag-Spam.** Pro Post 5 Hashtags, dazu Suchbegriffe in der ersten Zeile der Caption („Jugendtraining“, „Übung“, „Kinderfußball“). Instagram-Suche läuft heute stark über Keywords.
8. **Wiederverwerten.** Jede Übung gibt es als Karussell und als Reel. Gut laufende Posts kommen nach 6–8 Wochen in neuer Form wieder.

## 6. Profil-Setup

- **Name (durchsuchbar!):** `Coach Mic | Jugendtraining & Übungen`
- **Handle:** `@coachmic.fussball`. Alternativen: `@coach.mic.fussball`, `@coachmic_training`. **Verfügbarkeit konnte ich nicht prüfen**, das musst du beim Anlegen testen. Wenn du ein anderes Handle nimmst, trag es in `config.json` ein und render neu.
- **Kontotyp:** Creator-Konto (Kategorie „Coach“ oder „Bildung“). Das brauchen wir für Insights und für automatisches Posten.
- **Bio:**
  ```
  ⚽ Praxis statt Theorie – für Jugend- & Amateurtrainer
  📋 Übungen mit Diagramm · Coaching · Elternarbeit
  📚 6 Bücher für Trainer ↓
  ```
- **Link:** `links.html` (Link-in-Bio-Seite im Repo, siehe README)
- **Profilbild:** `output/profile/profilbild.png`
- **Story-Highlights:** Start hier · Übungen · Coaching · Eltern · Bücher (Cover in `output/profile/highlights/`)

## 7. Monetarisierung: der Funnel

```
Reel (Reichweite) → Profil → Karussell (Vertrauen) → Folgen
        → Link in Bio → Buch auf Amazon (KDP)
        → später: kostenloser PDF-Trainingsplan → Newsletter → Bücher, Bundles, Online-Kurs
```

- **Ab sofort:** Die CTA-Slides verweisen auf das passende Buch zum Thema (Buch 1–6).
- **Ab ca. 1.000 Followern:** Lead-Magnet „10 Hallen-Einheiten als PDF“ gegen E-Mail-Adresse. Dafür brauchen wir einen Newsletter-Anbieter.
- **Ab ca. 5.000 Followern:** Eigene Produkte (Trainingsplan-Bundles, Saisonplaner) und Kooperationen (Ausrüster, Trainings-Apps).

## 8. KPIs und Ziele

| Kennzahl | Woche 1–4 | Monat 2–3 | Monat 6 |
|---|---|---|---|
| Follower | 300–800 | 2.000–5.000 | 10.000+ |
| Speicherrate Karussells (Saves ÷ Reichweite) | > 2 % | > 3 % | > 3 % |
| Shares pro Eltern-Post | > 20 | > 100 | — |
| Durchschnittliche Wiedergabedauer Reels | > 50 % | > 60 % | — |
| Klicks auf den Bio-Link pro Woche | erst messen | 100+ | 500+ |

Diese Zielwerte sind **meine Einschätzung**, kein Versprechen. Wie schnell ein neuer Account wächst, hängt stark davon ab, ob einzelne Reels durchstarten. Nach 4 Wochen werten wir aus: Was gut läuft, machen wir öfter, was nicht läuft, fliegt raus.

## 9. Meine ehrliche Einschätzung

**Was dafür spricht:**
- Die Nische ist klar umrissen und sehr groß. In Deutschland gibt es Zehntausende Jugendmannschaften, fast alle mit Trainern, die ehrenamtlich arbeiten und wenig Zeit haben. Die suchen genau solche Inhalte.
- Es gibt schon fertige Produkte (6 Bücher). Damit kann der Kanal ab Tag 1 Geld bringen, nicht erst ab 10.000 Followern.
- Faceless passt hier gut: Diagramme und klare Ansagen brauchen kein Gesicht.

**Was dagegen spricht:**
- Faceless-Accounts bauen langsamer Vertrauen auf als Accounts mit Gesicht. Ausgleichen müssen das echte Geschichten aus dem Vereinsalltag („Letzte Woche bei uns in der U13 …“). **Dafür brauche ich deinen Input.** Alles andere kann ich schreiben, aber echte Geschichten erfinde ich nicht.
- Reels ohne Musik laufen schlechter. Den Ton musst du in der App drauflegen, solange das Posten nicht automatisiert ist (dauert 1 Minute pro Reel).
- Die ersten 4–6 Wochen sind zäh. Wachstum kommt durch Durchhalten und Nachsteuern, nicht durch den ersten Post.
