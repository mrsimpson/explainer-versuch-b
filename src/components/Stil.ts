// Das Modul stil.ts aus dem Auftrag (hier Stil.ts, weil die Laufzeit in components/ nur solche Namen erlaubt):
// Wortliste mit Paaren aus Verb und Nomen (mit Genitiv) und Baupläne für Satzpaare im Verbal- und im Nominalstil
// mit Zeit- oder Grundverhältnis. Die Sätze sind für diese App geschrieben.

export interface Subjekt {
  /** Nominativ mit Artikel: „der Zug“. */
  nom: string;
  /** Genitiv mit Artikel: „des Zuges“. */
  gen: string;
}

export interface Bauplan {
  verhaeltnis: "nach" | "vor" | "weil";
  subjekte: Subjekt[];
  /** Ortsangabe, leer, wenn keine. */
  ort: string;
  /** Infinitiv: „landen“. */
  verb: string;
  /** Dritte Person Präsens: „landet“. */
  praesens: string;
  /** Die Verbform im Nebensatz: „gelandet war“. */
  verbform: string;
  /** Das Nomen zum Verb, ohne Artikel: „Landung“. */
  nomen: string;
  /** Das Nomen mit dem Artikel im Fall, den die Präposition verlangt: „der Landung“. */
  nomenPhrase: string;
  /** Der Hauptsatz im Verbalstil und im Nominalstil. */
  folgeVerbal: string;
  folgeNominal: string;
  /** Die Handlung des Hauptsatzes: Verb und Nomen. */
  folgeVerb: string;
  folgeNomen: string;
  /** Ein Nomen aus dem Satz, das keine Handlung nennt. */
  ding: string;
  /** Ein Hauptsatz, der etwas anderes sagt. */
  andersVerbal: string;
  andersNominal: string;
}

const masc = (nom: string, gen: string): Subjekt => ({ nom: `der ${nom}`, gen: `des ${gen}` });
const fem = (nom: string): Subjekt => ({ nom: `die ${nom}`, gen: `der ${nom}` });
const neut = (nom: string, gen: string): Subjekt => ({ nom: `das ${nom}`, gen: `des ${gen}` });

export const BAUPLAENE: Bauplan[] = [
  {
    verhaeltnis: "nach",
    subjekte: [
      masc("Kühlschrank", "Kühlschranks"),
      masc("Heißluftballon", "Heißluftballons"),
      masc("Hubschrauber", "Hubschraubers"),
    ],
    ort: "auf dem Dach",
    verb: "landen",
    praesens: "landet",
    verbform: "gelandet war",
    nomen: "Landung",
    nomenPhrase: "der Landung",
    folgeVerbal: "begrüßten ihn die Möwen",
    folgeNominal: "erfolgte die Begrüßung durch die Möwen",
    folgeVerb: "begrüßen",
    folgeNomen: "Begrüßung",
    ding: "Möwen",
    andersVerbal: "begrüßte er die Möwen",
    andersNominal: "erfolgte die Begrüßung der Möwen",
  },
  {
    verhaeltnis: "nach",
    subjekte: [fem("Fähre"), neut("Schiff", "Schiffs"), masc("Dampfer", "Dampfers")],
    ort: "im Hafen",
    verb: "ankommen",
    praesens: "kommt an",
    verbform: "angekommen war",
    nomen: "Ankunft",
    nomenPhrase: "der Ankunft",
    folgeVerbal: "entluden Arbeiter die Fracht",
    folgeNominal: "erfolgte die Entladung der Fracht durch Arbeiter",
    folgeVerb: "entladen",
    folgeNomen: "Entladung",
    ding: "Arbeiter",
    andersVerbal: "brachten Arbeiter neue Fracht an Bord",
    andersNominal: "erfolgte die Verladung neuer Fracht durch Arbeiter",
  },
  {
    verhaeltnis: "vor",
    subjekte: [neut("Konzert", "Konzerts"), neut("Theaterstück", "Theaterstücks"), neut("Turnier", "Turniers")],
    ort: "in der Halle",
    verb: "beginnen",
    praesens: "beginnt",
    verbform: "begann",
    nomen: "Beginn",
    nomenPhrase: "dem Beginn",
    folgeVerbal: "verteilten Helfer Programme",
    folgeNominal: "erfolgte die Verteilung der Programme durch Helfer",
    folgeVerb: "verteilen",
    folgeNomen: "Verteilung",
    ding: "Helfer",
    andersVerbal: "sammelten Helfer Programme ein",
    andersNominal: "erfolgte das Einsammeln der Programme durch Helfer",
  },
  {
    verhaeltnis: "nach",
    subjekte: [masc("Unterricht", "Unterrichts"), fem("Probe"), fem("Versammlung")],
    ort: "in der Aula",
    verb: "enden",
    praesens: "endet",
    verbform: "geendet hatte",
    nomen: "Ende",
    nomenPhrase: "dem Ende",
    folgeVerbal: "stapelte die Klasse die Stühle",
    folgeNominal: "erfolgte das Stapeln der Stühle durch die Klasse",
    folgeVerb: "stapeln",
    folgeNomen: "Stapeln",
    ding: "Klasse",
    andersVerbal: "verteilte die Klasse die Stühle",
    andersNominal: "erfolgte das Verteilen der Stühle durch die Klasse",
  },
  {
    verhaeltnis: "weil",
    subjekte: [masc("Zug", "Zuges"), fem("Straßenbahn"), fem("Fähre")],
    ort: "",
    verb: "ausfallen",
    praesens: "fällt aus",
    verbform: "ausgefallen war",
    nomen: "Ausfall",
    nomenPhrase: "des Ausfalls",
    folgeVerbal: "organisierte die Schule einen Bus",
    folgeNominal: "erfolgte die Organisation eines Busses durch die Schule",
    folgeVerb: "organisieren",
    folgeNomen: "Organisation",
    ding: "Schule",
    andersVerbal: "bestellte die Schule den Bus ab",
    andersNominal: "erfolgte die Abbestellung des Busses durch die Schule",
  },
  {
    verhaeltnis: "vor",
    subjekte: [masc("Bus", "Busses"), masc("Zug", "Zuges"), neut("Schiff", "Schiffs")],
    ort: "",
    verb: "abfahren",
    praesens: "fährt ab",
    verbform: "abfuhr",
    nomen: "Abfahrt",
    nomenPhrase: "der Abfahrt",
    folgeVerbal: "zählte die Lehrerin die Klasse",
    folgeNominal: "erfolgte die Zählung der Klasse durch die Lehrerin",
    folgeVerb: "zählen",
    folgeNomen: "Zählung",
    ding: "Lehrerin",
    andersVerbal: "entließ die Lehrerin die Klasse",
    andersNominal: "erfolgte die Entlassung der Klasse durch die Lehrerin",
  },
  {
    verhaeltnis: "nach",
    subjekte: [masc("Astronaut", "Astronauten"), fem("Forscherin"), fem("Mannschaft")],
    ort: "in die Stadt",
    verb: "zurückkehren",
    praesens: "kehrt zurück",
    verbform: "zurückgekehrt war",
    nomen: "Rückkehr",
    nomenPhrase: "der Rückkehr",
    folgeVerbal: "lud die Bürgermeisterin zum Empfang ein",
    folgeNominal: "erfolgte die Einladung zum Empfang durch die Bürgermeisterin",
    folgeVerb: "einladen",
    folgeNomen: "Einladung",
    ding: "Bürgermeisterin",
    andersVerbal: "sagte die Bürgermeisterin den Empfang ab",
    andersNominal: "erfolgte die Absage des Empfangs durch die Bürgermeisterin",
  },
  {
    verhaeltnis: "vor",
    subjekte: [masc("Laden", "Ladens"), fem("Bücherei"), neut("Freibad", "Freibads")],
    ort: "",
    verb: "öffnen",
    praesens: "öffnet",
    verbform: "öffnete",
    nomen: "Öffnung",
    nomenPhrase: "der Öffnung",
    folgeVerbal: "putzte das Team die Fenster",
    folgeNominal: "erfolgte die Reinigung der Fenster durch das Team",
    folgeVerb: "putzen",
    folgeNomen: "Reinigung",
    ding: "Team",
    andersVerbal: "beschmierte das Team die Fenster",
    andersNominal: "erfolgte die Verschmutzung der Fenster durch das Team",
  },
  {
    verhaeltnis: "nach",
    subjekte: [fem("Lieferung"), masc("Transporter", "Transporters"), fem("Sendung")],
    ort: "im Lager",
    verb: "eintreffen",
    praesens: "trifft ein",
    verbform: "eingetroffen war",
    nomen: "Eintreffen",
    nomenPhrase: "dem Eintreffen",
    folgeVerbal: "sortierten Mitarbeiter die Pakete",
    folgeNominal: "erfolgte die Sortierung der Pakete durch Mitarbeiter",
    folgeVerb: "sortieren",
    folgeNomen: "Sortierung",
    ding: "Mitarbeiter",
    andersVerbal: "verschickten Mitarbeiter die Pakete",
    andersNominal: "erfolgte der Versand der Pakete durch Mitarbeiter",
  },
  {
    verhaeltnis: "weil",
    subjekte: [fem("Mauer"), neut("Gerüst", "Gerüsts"), masc("Turm", "Turms")],
    ort: "am Weg",
    verb: "einstürzen",
    praesens: "stürzt ein",
    verbform: "eingestürzt war",
    nomen: "Einsturz",
    nomenPhrase: "des Einsturzes",
    folgeVerbal: "sperrte die Stadt den Weg",
    folgeNominal: "erfolgte die Sperrung des Weges durch die Stadt",
    folgeVerb: "sperren",
    folgeNomen: "Sperrung",
    ding: "Stadt",
    andersVerbal: "öffnete die Stadt den Weg",
    andersNominal: "erfolgte die Öffnung des Weges durch die Stadt",
  },
];

const KONJUNKTION = { nach: "Nachdem", vor: "Bevor", weil: "Weil" } as const;
const PRAEPOSITION = { nach: "Nach", vor: "Vor", weil: "Wegen" } as const;
/** Was das Verhältnis verfälscht. */
const ANDERE_KONJUNKTION = { nach: "Bevor", vor: "Während", weil: "Obwohl" } as const;
const ANDERE_PRAEPOSITION = { nach: "Vor", vor: "Nach", weil: "Trotz" } as const;

const mitOrt = (wort: string, ort: string) => (ort ? `${wort} ${ort}` : wort);

export interface Fassung {
  plan: Bauplan;
  subjekt: Subjekt;
}

/** „Nachdem der Zug gelandet war, …“ */
export function verbalsatz(f: Fassung, k: string = KONJUNKTION[f.plan.verhaeltnis]): string {
  return `${k} ${mitOrt(f.subjekt.nom, f.plan.ort)} ${f.plan.verbform}, ${f.plan.folgeVerbal}.`;
}

/** „Nach der Landung des Zuges …“ */
export function nominalsatz(f: Fassung, p: string = PRAEPOSITION[f.plan.verhaeltnis]): string {
  return `${p} ${f.plan.nomenPhrase} ${mitOrt(f.subjekt.gen, f.plan.ort)} ${f.plan.folgeNominal}.`;
}

/** Halb und halb: Nebensatz mit Verb, Hauptsatz mit Nomen, oder umgekehrt. */
export function mischsatz(f: Fassung, erst: "verb" | "nomen"): string {
  if (erst === "verb")
    return `${KONJUNKTION[f.plan.verhaeltnis]} ${mitOrt(f.subjekt.nom, f.plan.ort)} ${f.plan.verbform}, ${f.plan.folgeNominal}.`;
  return `${PRAEPOSITION[f.plan.verhaeltnis]} ${f.plan.nomenPhrase} ${mitOrt(f.subjekt.gen, f.plan.ort)} ${f.plan.folgeVerbal}.`;
}

export type Fehler = "kasus" | "verhaeltnis" | "inhalt";

/** Die drei falschen Umformungen, jede mit ihrem Fehler. */
export function falsche(f: Fassung, ziel: "nominal" | "verbal"): { satz: string; fehler: Fehler }[] {
  const { plan, subjekt } = f;
  if (ziel === "nominal") {
    return [
      { satz: nominalsatz({ plan, subjekt: { ...subjekt, gen: subjekt.nom } }), fehler: "kasus" },
      { satz: nominalsatz(f, ANDERE_PRAEPOSITION[plan.verhaeltnis]), fehler: "verhaeltnis" },
      { satz: nominalsatz({ plan: { ...plan, folgeNominal: plan.andersNominal }, subjekt }), fehler: "inhalt" },
    ];
  }
  return [
    { satz: verbalsatz({ plan, subjekt: { ...subjekt, nom: subjekt.gen } }), fehler: "kasus" },
    { satz: verbalsatz(f, ANDERE_KONJUNKTION[plan.verhaeltnis]), fehler: "verhaeltnis" },
    { satz: verbalsatz({ plan: { ...plan, folgeVerbal: plan.andersVerbal }, subjekt }), fehler: "inhalt" },
  ];
}

/** Die Satzkarten in der richtigen Reihenfolge und zwei Karten, die nicht passen. */
export function karten(f: Fassung, ziel: "nominal" | "verbal"): { richtig: string[]; falsch: string[] } {
  const { plan, subjekt } = f;
  if (ziel === "nominal") {
    return {
      richtig: [
        `${PRAEPOSITION[plan.verhaeltnis]} ${plan.nomenPhrase}`,
        mitOrt(subjekt.gen, plan.ort),
        "erfolgte",
        `${plan.folgeNominal.replace(/^erfolgte /, "")}.`,
      ],
      falsch: [mitOrt(subjekt.nom, plan.ort), `${ANDERE_PRAEPOSITION[plan.verhaeltnis]} ${plan.nomenPhrase}`],
    };
  }
  return {
    richtig: [
      KONJUNKTION[plan.verhaeltnis],
      mitOrt(subjekt.nom, plan.ort),
      `${plan.verbform},`,
      `${plan.folgeVerbal}.`,
    ],
    falsch: [mitOrt(subjekt.gen, plan.ort), ANDERE_KONJUNKTION[plan.verhaeltnis]],
  };
}

/** Wie das Verb zum Nomen wurde (oder umgekehrt) und wohin das Subjekt gewandert ist. */
export function erklaerung(f: Fassung, ziel: "nominal" | "verbal"): string {
  const verbal = `${f.subjekt.nom} ${f.plan.praesens}`;
  const nominal = `die ${f.plan.nomen} ${f.subjekt.gen}`
    .replace(/^die (Beginn|Ausfall|Einsturz)/, "der $1")
    .replace(/^die (Ende|Eintreffen)/, "das $1");
  return ziel === "nominal"
    ? `Aus „${verbal}“ wird „${nominal}“: Das Verb „${f.plan.verb}“ wird zum Nomen „${f.plan.nomen}“, und das Subjekt steht jetzt im Genitiv.`
    : `Aus „${nominal}“ wird „${verbal}“: Das Nomen „${f.plan.nomen}“ wird zum Verb „${f.plan.verb}“, und aus dem Genitiv wird wieder das Subjekt.`;
}

/** Der Bauplan und das Subjekt zur Aufgabennummer: erst alle Baupläne, dann mit dem nächsten Subjekt. */
export function fassung(seed: number): Fassung {
  const i = (((seed - 1) % 60) + 60) % 60;
  const plan = BAUPLAENE[i % BAUPLAENE.length] as Bauplan;
  const subjekt = plan.subjekte[Math.floor(i / BAUPLAENE.length) % plan.subjekte.length] as Subjekt;
  return { plan, subjekt };
}
