export type Language = "en" | "de";

/** End a sentence. Shortened numbers such as "160 Mio." bring their own full stop. */
const end = (sentence: string) => (sentence.endsWith(".") ? sentence : `${sentence}.`);

/** The words that the scripts write. All others are in index.html. */
export const texts = {
  en: {
    pageTitle: "Your numbers on a globe · Gralobe",
    forestTitle: "Forest area, 2023",
    forestSource: "FAO via World Bank",
    untitled: "My numbers",
    source: (source: string) => `Source: ${source}`,
    orMore: (number: string) => `${number} or more`,
    more: (names: string, count: number) => `${names} and ${count} more`,
    flatMap: "Flat map",
    globe: "Globe",
    nothingFound: "No countries with numbers found yet. Each line needs a country and a number.",
    empty: "Paste your list to see it on the globe.",
    one: (entry: string) => end(`1 country on the map: ${entry}`),
    many: (count: number, low: string, high: string) =>
      end(`${count} countries on the map, from ${low} to ${high}`),
    several: (count: number, first: string, last: string, low: string, high: string) =>
      end(`${count} countries on the map, ${first} to ${last}. In ${last} from ${low} to ${high}`),
    groups: (names: string) => end(`Left out, because they are groups of countries: ${names}`),
    gaps: (count: number) =>
      `${count === 1 ? "1 country has" : `${count} countries have`} no number for some of the years, and no color then.`,
    noGlobe: "This browser cannot draw the globe (WebGL is missing), so you see a flat map.",
    play: "Play through the years",
    pause: "Pause",
    year: "Year",
    recording: (year: string) => `Recording the clip, please keep this page open: ${year}`,
    clipSaved: "The clip is in your downloads.",
    clipFailed: "The clip could not be recorded. Please reload this page and try again.",
    internetTitle: "People using the internet",
    internetSource: "ITU via World Bank",
    tooSmall: (names: string) => end(`Too small for this map, so not shown: ${names}`),
    withoutNumber: (names: string) => end(`Without a number: ${names}`),
    repeated: (names: string) =>
      end(`More than once in your list, the last number counts: ${names}`),
    endings: (words: string) =>
      `Your numbers have different endings, which are not read: ${words}. Please write all numbers in the same unit.`,
    capped: (number: string) =>
      end(`A few numbers are far above the others. The strongest color starts at ${number}`),
    point: "point for decimals",
    comma: "comma for decimals",
    sorted: "You sorted these names",
    unknown: (count: number) =>
      count === 1 ? "1 name is not a country I know" : `${count} names are not countries I know`,
    choose: "Choose a country…",
    leaveOut: "Leave it out",
    similar: "Similar names",
    all: "All countries",
    colors: { Orange: "Orange", Blue: "Blue", Green: "Green", Purple: "Purple" },
    pictureSaved: "The picture is in your downloads. It shows the map as you see it now.",
    preparing: "Preparing…",
    pageSaved: "The web page is in your downloads. This one file works on its own.",
    failed: "The web page could not be prepared. Please reload this page and try again.",
    copied: "Copied",
    copyByHand: "The line is selected. Please copy it with the keyboard.",
  },
  de: {
    pageTitle: "Eigene Zahlen auf dem Globus · Gralobe",
    forestTitle: "Waldfläche, 2023",
    forestSource: "FAO über die Weltbank",
    untitled: "Eigene Zahlen",
    source: (source: string) => `Quelle: ${source}`,
    orMore: (number: string) => `${number} oder mehr`,
    more: (names: string, count: number) => `${names} und ${count} weitere`,
    flatMap: "Flache Karte",
    globe: "Globus",
    nothingFound:
      "Noch keine Länder mit Zahlen gefunden. Jede Zeile braucht ein Land und eine Zahl.",
    empty: "Liste einfügen, dann erscheint sie auf dem Globus.",
    one: (entry: string) => end(`1 Land auf der Karte: ${entry}`),
    many: (count: number, low: string, high: string) =>
      end(`${count} Länder auf der Karte, von ${low} bis ${high}`),
    several: (count: number, first: string, last: string, low: string, high: string) =>
      end(
        `${count} Länder auf der Karte, ${first} bis ${last}. Im Jahr ${last} von ${low} bis ${high}`,
      ),
    groups: (names: string) => end(`Weggelassen, weil es Ländergruppen sind: ${names}`),
    gaps: (count: number) =>
      `${count === 1 ? "1 Land hat" : `${count} Länder haben`} nicht für jedes Jahr eine Zahl und dann keine Farbe.`,
    noGlobe:
      "Dieser Browser kann den Globus nicht zeichnen (WebGL fehlt). Deshalb steht hier eine flache Karte.",
    play: "Jahre abspielen",
    pause: "Anhalten",
    year: "Jahr",
    recording: (year: string) => `Der Clip wird aufgenommen, bitte die Seite offen lassen: ${year}`,
    clipSaved: "Der Clip liegt bei den Downloads.",
    clipFailed:
      "Der Clip konnte nicht aufgenommen werden. Bitte diese Seite neu laden und noch einmal versuchen.",
    internetTitle: "Menschen, die das Internet nutzen",
    internetSource: "ITU über die Weltbank",
    tooSmall: (names: string) =>
      end(`Zu klein für diese Karte und deshalb nicht zu sehen: ${names}`),
    withoutNumber: (names: string) => end(`Ohne Zahl: ${names}`),
    repeated: (names: string) => end(`Mehrmals in der Liste, die letzte Zahl zählt: ${names}`),
    endings: (words: string) =>
      `Hinter den Zahlen stehen verschiedene Wörter, die nicht gelesen werden: ${words}. Bitte alle Zahlen in derselben Einheit schreiben.`,
    capped: (number: string) =>
      end(`Einige Zahlen liegen weit über den anderen. Die stärkste Farbe beginnt bei ${number}`),
    point: "Punkt vor den Nachkommastellen",
    comma: "Komma vor den Nachkommastellen",
    sorted: "Diese Namen sind zugeordnet",
    unknown: (count: number) =>
      count === 1 ? "1 Name passt zu keinem Land" : `${count} Namen passen zu keinem Land`,
    choose: "Land auswählen…",
    leaveOut: "Weglassen",
    similar: "Ähnliche Namen",
    all: "Alle Länder",
    colors: { Orange: "Orange", Blue: "Blau", Green: "Grün", Purple: "Lila" },
    pictureSaved:
      "Das Bild liegt bei den Downloads. Es zeigt die Karte so, wie sie gerade aussieht.",
    preparing: "Wird vorbereitet…",
    pageSaved: "Die Webseite liegt bei den Downloads. Diese eine Datei reicht aus.",
    failed:
      "Die Webseite konnte nicht erstellt werden. Bitte diese Seite neu laden und noch einmal versuchen.",
    copied: "Kopiert",
    copyByHand: "Die Zeile ist markiert. Bitte mit der Tastatur kopieren.",
  },
};

/** The language in the address, or else the first one of the browser that this page speaks. */
export function preferredLanguage(address: string, browser: readonly string[]): Language {
  const wanted = [new URLSearchParams(address).get("lang") ?? "", ...browser];
  const known = wanted.map((tag) => tag.slice(0, 2).toLowerCase());
  return known.find((tag) => tag === "de" || tag === "en") === "de" ? "de" : "en";
}
