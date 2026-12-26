---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks: never change a key or a value by hand.
archetype: explainer
phase: commit
prePushFailures: 0
failedChecks: { checks-pass: 8 }
---

# Plan: explainer-versuch-b, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-12-26. Explore, Plan, Code, Commit.*

## Goal

<!-- 1–2 sentences: what learners do, what they learn. -->

Lernende der Klassen 9–10 ordnen Äußerungen ein, formen sie um, begründen ihre Wirkung und schreiben verletzende oder
beeinflussende Äußerungen sachlich um. Sie erkennen, wie Sprache sich wandelt, sich nach Region und Fach unterscheidet
und wirkt (AUFTRAG.md).

## Key decisions

<!-- One line each: decision and reason. Archetype first. Your own choice without the creator: mark "(guess)". -->

- Archetyp `explainer`, Format 2, Strang `deutsch/sprache`: vom Auftrag vorgegeben.
- Nur Deutsch, Anrede „du“: Deutschunterricht Klasse 9–10.
- 13 Seiten in 6 Kapiteln statt 7: je Seite höchstens 350 Wörter Lesen und 350 in Aufgaben, die „Üben“-Folgen des
  Auftrags passen nicht auf eine Seite je Baustein (guess).
- Eigene Komponenten `Regler`, `Wortnetz`, `ZweiEbenen`, nach den Angaben im Auftrag neu gebaut (ohne `docs/konzepte/`).
  Aus `stil.ts` wird `src/components/Stil.ts`: Die Laufzeit erlaubt in `components/` nur Dateinamen in PascalCase.
- Kein Vorbild, keine vorhandene App angesehen.
- `scope`: ja, auf jeder Seite: Die App hat offene Aufgaben, die ein Tutor nur mit `scope` beurteilt.
- Keine Prüfer (Learner Check, Subject Check, Whole-app Check): erster Entwurf.

## Notes

<!-- Strand or subject, competencies by chapter (ids), didactic approach, scope, sources and licences, open questions. -->

### Strang und Bausteine
`deutsch/sprache`, Richtstufe 9-10. Bausteine: `sprachwandel`, `dialekt`, `nominalstil-und-verbalstil`, `fachsprache`,
`sach-und-beziehungsebene`, `manipulation-durch-sprache`, `diskriminierende-sprache`.

### Seiten
| Kapitel | Seite | Baustein | Wiederholungsseite davor (nicht in der App geübt) |
|---|---|---|---|
| 1 `wandel` | `ursachen`, `frueher-heute` | sprachwandel | `erbwort-lehnwort-fremdwort`, `bedeutungswandel` |
| 2 `dialekt` | `merkmale`, `passend` | dialekt | `standard-und-bildungssprache` |
| 3 `stil` | `erkennen`, `umformen` | nominalstil-und-verbalstil | `nominalisierung-grossschreiben` |
| 3 `stil` | `fachsprache` | fachsprache | (Standardsprache: schon in Kapitel 2 wiederholt) |
| 4 `ebenen` | `trennen`, `streit` | sach-und-beziehungsebene | `kommunikationsmodell` |
| 5 `beeinflussen` | `woerter`, `saetze` | manipulation-durch-sprache | `nachricht-und-kommentar`, `rhetorische-figuren` |
| 6 `abwertung` | `muster`, `vermeiden` | diskriminierende-sprache | keine: baut auf Kapitel 5 auf |

### Übungsmuster (Deutsch)
Bemerken dann erklären, Probe am Satz, nach einem Merkmal sortieren, umschreiben (mit typischem Fehler je falscher
Fassung), Grenzfall beurteilen, offene Schreibaufgabe mit Prüfpunkten.

### Weg und Fehlvorstellung je Baustein
- sprachwandel: Wörter nach der Probe „von außen? neue Sache? kürzer?“ zuordnen. Fehlvorstellung: Wandel ist Verfall.
- dialekt: Merkmal (Wort, Laut, Grammatik) neben die Standardform stellen. Fehlvorstellung: Dialekt ist falsches Deutsch.
- nominalstil-und-verbalstil: Handlung im Satz suchen (Verb oder Nomen) und umbauen. Fehlvorstellung: Nominalstil ist
  immer besser oder „gehobener“; beim Umformen bleibt das Zeitverhältnis egal.
- fachsprache: Merkmale an einem Text markieren. Fehlvorstellung: Fachsprache besteht nur aus Fremdwörtern.
- sach-und-beziehungsebene: Sache und Beziehung getrennt aufschreiben, Signal zeigen. Fehlvorstellung: Ein Satz meint
  nur, was in den Wörtern steht.
- manipulation-durch-sprache: Mittel markieren und mit einer Frage entlarven. Fehlvorstellung: Wer Fakten nennt, kann
  nicht beeinflussen.
- diskriminierende-sprache: Gilt das für jeden Einzelnen? Fehlvorstellung: Ein nett gemeintes Klischee ist harmlos.

### Umfang
Drin: die „Üben“-Teile aller sechs Kapitel. Nicht drin (Abgrenzung im Auftrag): Herkunftsklassen einzelner Wörter,
rhetorische Figuren selbst, Werbung als Textsorte, Falschmeldungen und Algorithmen, Sachlich schreiben als Schreibform.
Sprache: Deutsch.

### Quellen (geöffnet am 26.12.2026)
- DWDS-Artikel Fenster (Etymologie Pfeifer), chillen, Smartphone, Kita, Akku, googeln, liken, simsen, backen, wegen,
  Schrippe, Rundstück, Weck, Nullwachstum, freisetzen, Preisanpassung („verhüllend“): https://www.dwds.de/wb/<Wort>
- Atlas zur deutschen Alltagssprache: https://www.atlas-alltagssprache.de/brotchen/ (Semmel, Weckle, Weck, Brötchen,
  Schrippe), https://www.atlas-alltagssprache.de/artikelvorname/ (Artikel vor Vornamen von der Mitte nach Süden)
- Wikipedia „Benrather Linie“ (maken/machen) und „Zweite Lautverschiebung“ (Appel/Apfel), „Nominalstil“, „Fachsprache“,
  „Vier-Seiten-Modell“ (Watzlawick: Inhalts- und Beziehungsaspekt), „Regiolekt“
- Brüder Grimm, Der Froschkönig oder der eiserne Heinrich (1857), gemeinfrei, Wortlaut nach
  https://de.wikisource.org/wiki/Der_Froschk%C3%B6nig_oder_der_eiserne_Heinrich_(1857)

- Zusätzlich beim Bauen: Wikipedia „Niederdeutsche Sprache“ (Water) und „Berliner Dialekt“ (ick, det, wat, g wird am
  Wortanfang meist zu j); DWDS „freisetzen“ (OpenThesaurus dort: „verhüllend“ für kündigen).
- Die Dialektsätze („Ick hab det nich jesehn.“, „Ik will Water.“) sind aus diesen Regeln selbst gebildet, nicht belegt.

### Prüfungen (zweite Stufe)
Je ein eigener Unteragent, der die Seiten nicht geschrieben hat: Learner Check der Musterseite, Whole-app Check,
Subject Check aller Seiten, und nach den Änderungen an gemeinsamen Komponenten noch einmal der Learner Check der
Musterseite. Die drei Prüfaufgaben bleiben im Plan offen: `lernapps plan done` hakt nur Aufgaben der laufenden Phase ab,
und der Plan steht schon in Commit.

**Gefunden**
- Learner Check (etwa 12 Befunde): keine offene Aufgabe, Fachwörter erst nach dem Text, unklare Anweisung bei den zwei
  Ebenen, absurde falsche Antworten, Aufgaben ohne die Seite lösbar.
- Fach (etwa 27): 4 sachliche Fehler (backte, Natriumchlorid, Genitiv beim Umformen, „Nach Erfolgen“), 4 strittige
  Punkte, 6 zu Unrecht abgelehnte oder doppelt zuzuordnende Antworten, 13 Zeilen zu einfache Aufgaben. Etwa 54 % der
  Übungen gehen über Wiedergeben hinaus, die Seiten werden nicht schwerer.
- Ganze App (etwa 30): nicht eingeführte Begriffe (Verbindungsarten, Ich-Botschaft, starkes Verb, Stufen des Reglers,
  obwohl–trotz, aufwertend), Widersprüche zwischen Tabelle und Aufgabe, Prüfpunkte, die die Aufgabe nicht verlangt.
- Nachprüfung der Musterseite (etwa 10): Formulierungen, vorweggenommene Antwort in der offenen Aufgabe.

**Geändert**
- Komponenten, für alle Seiten: Regler erklärt links, Mitte, rechts und kennt Merkmale, die man so oder so sehen kann;
  Wortnetz nimmt mehrere richtige Verbindungen und Ursachen an; WirkRegler nimmt beide Fragenamen an; ZweiEbenen hat
  eine Anweisung und glaubwürdigere falsche Antworten.
- Fachfehler alle berichtigt; Berlinisch, Vier-Seiten-Modell und Streit-Regler eingeordnet.
- Begriffe vor der Übung eingeführt; offene Aufgabe auf der Musterseite; Prüfpunkte und Aufgabentexte angeglichen;
  Kapitel 6 ohne echte Gruppen (die Sätze über „Jungs“ verstießen gegen den Auftrag), mit zwei neuen Fällen zum Urteilen;
  eine Fehlersuche statt Genitiv-Lücke.

**Nicht umgesetzt**
- Linktexte „deutsch/…“ auf den Wiederholungsseiten, „Aufgabe Nr.“, „Bearbeite zuerst die Aufgabe“, fehlender
  Weiter-Link auf der letzten Seite, Vergleichen nimmt jeden Text an: kommen aus der Laufzeit.
- Erfundene Gruppen in Kapitel 6 wirken kindlich; Sortieren und Regler bleiben: Der Auftrag gibt beides vor.
- Längere echte Texte, Daten deuten, steigende Schwierigkeit: neue Aufgabenformen und Quellen, für eine nächste Fassung.
- Einige leichte Aufgaben (Verb–Nomen, Brötchennamen, Uni und Limo, „Wann passt …“, Stimmt/Stimmt nicht) und die
  absichtlich falschen Sätze in StilUmbau: als Einstieg belassen.
- Musterseite: Die Signale stehen in der Tabelle über der Sortieraufgabe, die erste Variante wiederholt das Beispiel,
  Ton und Wort sind bei manchem Signal nicht scharf zu trennen, das Sender-Empfänger-Modell wird erst auf der nächsten
  Seite aufgegriffen.
- Keine Überleitungen zwischen den Seiten, keine durchgehenden Figuren (der Auftrag will keine Rahmengeschichte);
  Glossar bleibt klein.

### Weiter ungeprüft
- Die Änderungen nach den Prüfungen haben die Prüfer nicht noch einmal gesehen, außer auf der Musterseite; deren letzte
  kleine Korrekturen auch nicht.
- Die Beispiele in Kapitel 6 hat noch kein zweiter Mensch gegengelesen (Auftrag); ein Unteragent ersetzt das nicht.
- „Nullwachstum“ als beschönigend stammt aus dem Auftrag; DWDS markiert das Wort nicht so.
- Erfundene Äußerungen und Dialektsätze sind eigene Beispiele, keine Belege.

### Gesehen, nicht benutzt
Die Lernlandkarte nennt bei den Bausteinen eine vorhandene App mit Seitenadressen. Sie wurde nicht geöffnet.

## Explore

<!--
- Find out what the app teaches, for whom, how much and how it looks. Ask; write no code, run no `create`.
- An answer counts only in the creator's words under "Answers". At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [x] Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live,
      and that you do the technical part (GitHub) at the end.
- [x] Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] Load skill `lernapps-map-assignment` and do what it says: the map's competencies under "Notes", or its
      assignment. A subject without a map: skip this task and say so.
- [x] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says. Write it and its reason under "Key decisions".
- [x] Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [x] Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [x] Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [x] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [x] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [x] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.
      Creator: Angenommen, wie du es vorschlägst. Offene Fragen entscheidest du selbst und schreibst sie in den Plan.

### Answers

<!-- The interview: per topic the creator's answer, in their words. Keep the topics. -->

- Goal: what learners do in the app, what they learn.
  → (Auftrag) Einordnen, umformen, Wirkung begründen, verletzend oder manipulierend in sachlich umschreiben.
- Learners: subject, school year, prior knowledge.
  → (Auftrag) Deutsch, Richtstufe 9-10; vorher die unter „Baut auf“ genannten Bausteine.
- Model and focus: an app of the catalog (https://lernapps.net/apps/llms.txt) as model; what matters most (exercises,
  visualisations, game feel).
  → (Auftrag) Keine Vorlage-App. Übungen mit Regler und Wortnetz stehen im Mittelpunkt.
- Hurdles: misconceptions and mistakes of the learners; the creator's examples and experiments.
  → (guess) Siehe „Weg und Fehlvorstellung je Baustein“.
- Content: who writes it (creator, you, from sources); own material (worksheets, tests).
  → (Auftrag) Ich schreibe die Inhalte aus Quellen; kein Material des Creators.
- Amount: how much content in the first version; what comes later.
  → (Auftrag) Alle sechs Kapitel mit allen sieben Bausteinen.
- Languages: German only, or German and English. Never English only.
  → (guess) Nur Deutsch.
- Look and feel: calm like a worksheet, or like a game (colours, praise, effects); dark mode.
  → fixed by the archetype
- Terms: the creator's words for the main things in the app, used everywhere.
  → (Auftrag) Regler, Wortnetz, Steckbrief, Ursache, Wertung, Sachebene, Beziehungsebene.
- Finding the app: what teachers and parents would search for.
  → (guess) Sprachwandel, Dialekt, Nominalstil, Fachsprache, Sach- und Beziehungsebene, Manipulation, diskriminierende Sprache Klasse 9/10. (Kein Katalogeintrag in diesem Auftrag.)

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read.
-->

### Tasks

- [x] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [x] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [x] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [x] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [x] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Angenommen, wie du es vorschlägst. Offene Fragen entscheidest du selbst und schreibst sie in den Plan.

### Content method

<!-- One line each: the patterns and where; the figures and how they are made; the data files; each component, what it
checks and what it cannot; how a later agent adds a chapter. It becomes the content guide in Code. -->
<!-- An explainer: per figure, model and component its learning action in two to four sentences
(`explainer-representation-explained`); per page its prerequisites the app does not practise, and which get a recap
page, which a link. -->

### Muster je Baustein
- sprachwandel: nach Ursache sortieren (Sortieren, Wortnetz-Steckbrief). „buk“/„backte“, „wegen dem Regen“: wo passt die
  Form? Beispiel: „chillen“ → Sprachkontakt.
- dialekt: Merkmal neben die Standardform stellen; Regler. Beispiel: „Appel“ / „Apfel“ (Laut).
- nominalstil-und-verbalstil: erzeugt aus `Stil.ts` (umformen, einordnen). Beispiel: „Nach der Landung …“ / „Nachdem …“.
- fachsprache: Merkmale sortieren, Wortnetz Fachwort–Alltagswort, Regler. Beispiel: „Die Lösung wird erhitzt.“
- sach-und-beziehungsebene: `ZweiEbenen`, Regler. Beispiel: „Du hast schon wieder das Licht angelassen.“
- manipulation-durch-sprache: Wortnetz `wertung`, `WirkRegler`, umschreiben. Beispiel: „Preisanpassung“.
- diskriminierende-sprache: Muster sortieren, „gilt das für jeden?“, Regler. Beispiel: „Die aus der 9c sind alle …“.

### Komponenten (nach den Angaben im Auftrag, neu gebaut)
- `ReglerLeiste.vue`: nur Anzeige und Auswahl. Zwei Pole, fünf Stufen als Optionsfelder. Kein `answer`.
- `Regler.vue` + `Regler.ts` (feste Aufgaben, Auswahl zufällig): Modus `einordnen` (Stufe wählen und die Merkmale
  ankreuzen, die man an der Äußerung zeigen kann), `fassung` (zu einer Zielstufe die passende Fassung einer Botschaft
  wählen), `reihe` (Äußerungen entlang der Pole ordnen). `check`: Stufe liegt in den erlaubten Stufen der Aufgabe,
  Merkmale stimmen; in `reihe` die Reihenfolge. `reason`: nennt das Merkmal, das übersehen wurde oder nicht vorkommt,
  nie die Stufe.
- `WirkRegler.vue` + `WirkRegler.ts` (erzeugt, Kapitel 5): neutrale Aussage plus null bis drei Mittel (Schlagwort,
  beschönigendes Wort, suggestive Frage, Verallgemeinerung, rhetorische Frage), jedes mit Gewicht; die Stufe folgt aus
  der Summe. `reason`: je Mittel die entlarvende Frage.
- `Stil.ts` (Modul): Verb-Nomen-Paare mit Genus und Genitiv; Baupläne mit Subjekt, Verb, Zeitverhältnis, Ergänzung.
- `StilUmbau.vue` + `.ts` (erzeugt): ein Satz und drei Umformungen (eine richtig, falscher Kasus, verschobener Sinn);
  schwer: Satzkarten ordnen. `reason`: welches Verb zu welchem Nomen wurde, wohin das Subjekt gewandert ist.
- `StilRegler.vue` + `.ts` (erzeugt): Satz aus dem Bauplan auf „Verbalstil – Nominalstil“ einordnen.
- `Wortnetz.vue` + `Wortnetz.ts`: Kernwort in der Mitte, Kandidaten darum. Modus `verbindungen` (je Kandidat den
  Namen wählen: Synonym, Gegenwort, Oberbegriff, Unterbegriff, Wortfamilie, keine; mit Probe) und `steckbrief` (Feld
  `ursache` oder `wertung` füllen). `reason` bei `wertung`: nennt das Synonym mit anderer Wertung.
- `ZweiEbenen.vue` + `ZweiEbenen.ts`: Situation, Äußerung, je Ebene drei Deutungen. `reason`: zeigt das Signal der
  Beziehungsebene.
- Nicht prüfbar: frei umgeschriebene Sätze. Dafür `open-task` mit Prüfpunkten; deshalb bekommt jede Seite `scope`.

### Seiten: Einstieg, Wechsel, Ertrag
Keine Rahmengeschichte (Auftrag: kurze Äußerungen und Textausschnitte).

| Seite | Einstieg (Fund) | Übungen in dieser Folge | Ertrag |
|---|---|---|---|
| wandel/ursachen | vier Wörter, zwei davon jünger als die Großeltern | Sortieren nach Ursache, Wortnetz-Steckbrief `ursache`, Auswahl, Grenzfall | Ursachen mit Beispiel erklären |
| wandel/frueher-heute | Anfang „Froschkönig“ (1857) | Sortieren alt/heute, „wegen“ mit Kasus, buk/backte, offene Aufgabe: drei Unterschiede begründen | alten Text vergleichen |
| dialekt/merkmale | dieselbe Backware, vier Namen | Zuordnen Wort–Region, Merkmalart sortieren, Laute, Artikel | Merkmale benennen |
| dialekt/passend | derselbe Satz in drei Stufen | Regler einordnen, Regler Fassung, Regler Reihe, offene Aufgabe | begründen, wann Dialekt passt |
| stil/erkennen | zwei Sätze zur Kühlschrank-Landung | StilRegler, Auswahl, Sortieren, Grenzfall Nutzen/Schaden | Stil erkennen |
| stil/umformen | Behördensatz | StilUmbau, Zuordnen Verb–Nomen, Zeitverhältnis, offene Aufgabe | in beide Richtungen umformen |
| stil/fachsprache | Versuchsbeschreibung | Wortnetz Fachwort–Alltagswort, Sortieren der Merkmale, Regler „Alltags- – Fachsprache“, offene Aufgabe | Merkmale beschreiben |
| ebenen/trennen | „Du hast schon wieder das Licht angelassen.“ | ZweiEbenen, Signale sortieren, Auswahl, ZweiEbenen mit Regieangabe | beide Ebenen trennen |
| ebenen/streit | kurzes Streitgespräch | Regler Sache/Beziehung, Störung erklären, Umschreibung wählen, offene Aufgabe | Streit entschärfen |
| beeinflussen/woerter | zwei Schlagzeilen zum selben Preis | Wortnetz `wertung`, Sortieren der Mittel, Auswahl | Wertung erkennen |
| beeinflussen/saetze | „Sie wollen doch auch nicht, dass …?“ | WirkRegler, Sortieren, Text markieren per Auswahl, offene Aufgabe | informierend umschreiben |
| abwertung/muster | „Die aus der 9c sind alle …“ | Muster sortieren, „gilt das für jeden?“, Regler sachlich/abwertend, Grenzfall | Muster erkennen |
| abwertung/vermeiden | ein nett gemeintes Klischee | Wortnetz `wertung`, Regler Fassung, Auswahl, offene Aufgabe | genau über einen Menschen und eine Sache schreiben |

Kapitel 6 nutzt nur erfundene Gruppen (Fans des FC Wolkenkuckucksheim, Klasse 9c, Bewohner des Planeten Zork) und
schreibt keine Schimpfwörter aus.

### Figuren und Daten
Figuren: `quote` für Texte, `table` für Merkmale, die Komponenten selbst. Keine Bilder von anderen. Daten: feste
Aufgaben stehen als `props` an der Seite, die sie nutzt.

### Weitere Kapitel
Kapitelordner anlegen, Seiten in `chapter.yaml`, Kapitel in `src/app.yaml`, Aufgaben als `props` der Komponenten.

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-explainer`.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Musterseite bauen: ebenen/trennen mit ZweiEbenen, Wiederholungsseite Kommunikationsmodell, vier Übungsarten; zeigt Sachebene und Beziehungsebene getrennt.
<!-- tasks: pattern (1 added): the one page or screen that is the pattern for the others -->
- [x] (skipped: erster Entwurf ohne Prüfer) Load skill `lernapps-learner-check` and do its learner check on the pattern page. Fix what it finds.
- [x] (skipped: erster Entwurf ohne Prüfer) Do the subject check of skill `lernapps-learner-check` on the pattern page. Fix what it finds.
- [x] **Checkpoint:** the pattern page. Show the creator the page and ask whether the others may follow it. Stop
      and wait. A change: change the pattern first.
      Creator: Angenommen, wie du es vorschlägst. Offene Fragen entscheidest du selbst und schreibst sie in den Plan.
- [x] Komponenten Regler, ReglerLeiste und Wortnetz mit Logik und Tests bauen.
- [x] Stil.ts, StilUmbau, StilRegler und WirkRegler mit Tests über viele Seeds bauen.
- [x] Kapitel 1 Sprachwandel: Wiederholungsseite, ursachen, frueher-heute.
- [x] Kapitel 2 Dialekt: Wiederholungsseite, merkmale, passend.
- [x] Kapitel 3 Stil und Fachsprache: Wiederholungsseite, erkennen, umformen, fachsprache.
- [x] Kapitel 4: Seite ebenen/streit.
- [x] Kapitel 5 Beeinflussung: Wiederholungsseite, woerter, saetze.
- [x] Kapitel 6 Abwertende Sprache: muster, vermeiden.
- [ ] Learner Check der Musterseite ebenen/trennen durch einen eigenen Unteragenten; Befunde beheben.
- [ ] Whole-app Check durch einen eigenen Unteragenten; Befunde beheben.
- [ ] Subject Check aller Seiten durch einen eigenen Unteragenten; Befunde beheben, Befunde unter Notes festhalten.
<!-- tasks: pages (11 added): the other pages or screens, after the pattern -->
- [x] Update the content guide so that it describes the app as built (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [x] (skipped: erster Entwurf ohne Prüfer) Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds; write under "Notes" what.
- [x] (skipped: erster Entwurf ohne Prüfer) Do the subject check of skill `lernapps-learner-check` on all pages. Fix what it finds; write under "Notes" what.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [ ] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [ ] Load skill `lernapps-github`. Set up the repository and Pages as it says.
- [ ] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [ ] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
- [ ] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says, and confirm at the address it names that
      the app shows.
- [ ] Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [ ] Fill the retrospective.
- [ ] Commit this plan on `main` and push it: the listing check and the review read it there.
- [ ] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

<!-- YAML valid against the entry schema the listing skill names. Only known values, never invented. -->

```yaml
```

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

<!-- Last phase completed, checkpoints passed. E.g. "commit; confirmed, published". -->

### Creator turns after the plan

<!-- Number of creator messages after the confirmation, topic of each. Target: at most 3. -->

### Where I had to guess

<!-- Each gap in plan, skills, messages or answers, and your choice. "None" if none. -->
