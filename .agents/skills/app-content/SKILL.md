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
- Wiederholungsseite `brauchst-du` am Kapitelanfang (`recap`), nennt jeden Baustein mit Namen, keine Übung.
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
- Wortnetz `verbindungen` und `steckbrief`: `Wortnetz`, Beispiel: `wandel/ursachen.yaml`.
- Zwei Ebenen: `ZweiEbenen`, Beispiel: `ebenen/trennen.yaml`.
- Bausteine der Laufzeit: `categorization`, `matching`, `single-choice`, `multiple-choice`, `ordering`, `open-task`.

## Figures

Keine fremden Bilder. `quote` für Textausschnitte, `table` für Merkmale, sonst die Komponenten. Farben nur aus den
Variablen der Laufzeit; die Wahl wird auch durch Form oder Text angezeigt.

## Sources

DWDS (`https://www.dwds.de/wb/<Wort>`), Atlas zur deutschen Alltagssprache (Seiten `brotchen`, `artikelvorname`),
Wikipedia (Benrather Linie, Zweite Lautverschiebung, Nominalstil, Fachsprache, Vier-Seiten-Modell), Brüder Grimm
„Froschkönig“ 1857 nach de.wikisource.org (gemeinfrei). Jedes Dialekt- und Wandelbeispiel braucht einen solchen Beleg;
ohne Beleg wird es nicht verwendet. In eigenen Worten schreiben.

## Adding a chapter or round

1. Baustein und „Ich kann …“ aus der Karte oben eintragen.
2. Ordner `src/<kapitel>/` mit `chapter.yaml` und Seiten; Kapitel in `src/app.yaml` eintragen.
3. Fehlende Voraussetzungen auf `brauchst-du.yaml` wiederholen.
4. Übungen aus den Mustern oben, jede Komponente mit `examples`.
5. `npx vp build`, `npx --no -- lernapps check`, Commit.

## Rules learned from mistakes

None yet.
