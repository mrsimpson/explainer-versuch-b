---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

## Curriculum

Deutsch, Klasse 9–10, ohne Land und Schulform. Orientierung ist die Lernlandkarte, Strang `deutsch/sprache`
(https://lernapps.net/apps/map/deutsch.json). Kein Lehrplan. Vorgabe ist `AUFTRAG.md` im Repo.

## Competencies

- Kapitel `wandel`: `sprachwandel` (`ursachen`, `frueher-heute`).
- Kapitel `dialekt`: `dialekt` (`merkmale`, `passend`).
- Kapitel `stil`: `nominalstil-und-verbalstil` (`erkennen`, `umformen`), `fachsprache` (`fachsprache`).
- Kapitel `ebenen`: `sach-und-beziehungsebene` (`trennen`, `streit`).
- Kapitel `beeinflussen`: `manipulation-durch-sprache` (`woerter`, `saetze`).
- Kapitel `abwertung`: `diskriminierende-sprache` (`muster`, `vermeiden`).

Die „Ich kann …“-Sätze stehen in der Karte und werden nicht umformuliert.

## Content structure

- Seite: Abschnitte `einstieg` (Situation und Fund), `erklaerung`, `uebung`, bei offener Aufgabe `schreiben`.
  Jede Seite hat `scope`.
- Höchstens 350 Wörter Lesetext und 350 in Aufgaben und Rückmeldungen, mindestens vier Übungen verschiedener Art,
  darunter mindestens eine Frage oder `generated` (Komponenten zählen dafür nicht).
- Wiederholungsseite `brauchst-du` am Kapitelanfang (`recap`, bei zweien als Liste), nennt jeden Baustein mit Namen,
  keine Übung. Kapitel `abwertung` hat keine: Es baut auf Kapitel `beeinflussen` auf, das die App übt.
- Kapitelreihenfolge in `src/app.yaml`: wandel, dialekt, stil, ebenen, beeinflussen, abwertung.
- Kapitel `abwertung`: nur erfundene Gruppen (Zorkianer, FC Wolkenkuckucksheim, Klasse 9c). Ein Klischee steht nie ohne
  den Satz, dass es eines ist, und warum.
- Keine Rahmengeschichte: kurze Äußerungen und Textausschnitte.

## Terminology

- Anrede „du“. Einfache Sätze.
- Regler, Wortnetz, Steckbrief, Ursache, Wertung (aufwertend, neutral, abwertend), Sachebene, Beziehungsebene,
  Standardsprache (nicht „Hochdeutsch“ im Sinn von richtig), regionale Umgangssprache, Dialekt.
- Kein Dialekt heißt falsch; „wo passt die Form“ statt „Fehler“.
- Abwertende Bezeichnungen für echte Gruppen und Schimpfwörter werden nicht ausgeschrieben.

## Exercise patterns

- Regler `einordnen`, `fassung`, `reihe`: `Regler`, Aufgaben als `props.tasks`. Beispiel: `dialekt/passend.yaml`.
- Regler Beeinflussung (erzeugt): `WirkRegler`. Beispiel: `beeinflussen/saetze.yaml`.
- Stil (erzeugt, `Stil.ts`): `StilUmbau` (umformen), `StilRegler` (einordnen). Beispiel: `stil/umformen.yaml`.
- Wortnetz `steckbrief`: `Wortnetz` mit Feld Ursache (`wandel/ursachen.yaml`) oder Wertung
  (`beeinflussen/woerter.yaml`, `abwertung/vermeiden.yaml`); bei Wertung nennt `hinweis` das Synonym mit anderer
  Wertung. `verbindungen` mit Proben je Verbindungsart: `stil/fachsprache.yaml`, `dialekt/merkmale.yaml`.
- Zwei Ebenen: `ZweiEbenen`, Beispiel: `ebenen/trennen.yaml`.
- Bausteine der Laufzeit: `categorization`, `matching`, `single-choice`, `multiple-choice`, `true-false` (eine
  Aussage je Aufgabe), `open-task` (Punkte mit `source` auf einen Abschnitt).
- Erzeugte Komponenten (`WirkRegler`, `StilRegler`, `StilUmbau`): neue Inhalte kommen in ihre `.ts`-Dateien
  (`THEMEN`, `BAUPLAENE`); danach die `examples` mit Seed 1 neu ausrechnen und die Tests laufen lassen.

## Figures

Keine fremden Bilder. `quote` für Textausschnitte, `table` für Merkmale, sonst die Komponenten. Farben nur aus den
Variablen der Laufzeit; die Wahl wird auch durch Form oder Text angezeigt.

## Sources

DWDS (`https://www.dwds.de/wb/<Wort>`), Atlas zur deutschen Alltagssprache (Seiten `brotchen`, `artikelvorname`),
Wikipedia (Benrather Linie, Zweite Lautverschiebung, Niederdeutsche Sprache, Berliner Dialekt, Nominalstil,
Fachsprache, Vier-Seiten-Modell), Brüder Grimm
„Froschkönig“ 1857 nach de.wikisource.org (gemeinfrei). Jedes Dialekt- und Wandelbeispiel braucht einen solchen Beleg;
ohne Beleg wird es nicht verwendet. In eigenen Worten schreiben.

## Adding a chapter or round

1. Baustein und „Ich kann …“ aus der Karte oben eintragen.
2. Ordner `src/<kapitel>/` mit `chapter.yaml` und Seiten; Kapitel in `src/app.yaml` eintragen.
3. Fehlende Voraussetzungen auf `brauchst-du.yaml` wiederholen.
4. Übungen aus den Mustern oben, jede Komponente mit `examples`.
5. `npx vp build`, `npx --no -- lernapps check`, Commit.

## Rules learned from mistakes

- YAML in geschweiften Klammern: jeden Wert mit Komma in Anführungszeichen setzen, sonst zerfällt er.
- Komponenten zählen nicht zu den vier Übungen je Seite.
- Tabellen auf 360 px ansehen: höchstens zwei Spalten, keine sehr langen Wörter in Beispielsätzen.
- Ein Hinweis beim Sortieren darf den Namen einer Kategorie nicht enthalten.
- Trennbare Verben als Ganzes anbieten („lud … ein“).
- Jede Verbindungsart, jeder Begriff und jeder Prüfpunkt steht auf der Seite oder in der Aufgabe, bevor er verlangt wird.
- Passt mehr als eine Antwort, sie annehmen: `auch` (Regler, Wortnetz-Verbindung), `auchWert` (Wortnetz-Steckbrief).
- Falsche Antworten müssen glaubwürdig sein, nicht albern.
- Erfundene Gruppen auch in Nebensätzen: keine „Jungs“ oder „Mädchen“ in Kapitel `abwertung`.
