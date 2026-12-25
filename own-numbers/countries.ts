import table from "./countries.json";
import type { Language } from "./texts";

export interface Country {
  /** The number that the map data uses. */
  id: string;
  alpha3: string;
  english: string;
  german: string;
}

// Other common spellings: short forms, former names and the names in tables of
// the World Bank and the United Nations. Accents, case and dots don't matter.
const otherNames: Record<string, string> = {
  AE: "UAE, Emirates, Emirate, VAE",
  BA: "Bosnia, Bosnien, Bosnien-Herzegowina",
  BN: "Brunei Darussalam",
  BO: "Bolivia (Plurinational State of)",
  BS: "Bahamas, The Bahamas",
  BY: "Weissrussland, Weißrussland",
  CD: "DR Congo, DRC, Congo Dem Rep, Dem Rep Congo, Democratic Republic of the Congo, Congo (Kinshasa), Demokratische Republik Kongo, DR Kongo",
  CF: "CAR",
  CG: "Congo Rep, Republic of the Congo, Congo (Brazzaville), Republik Kongo",
  CI: "Ivory Coast, Elfenbeinküste",
  CN: "PR China, People's Republic of China, Volksrepublik China, VR China",
  CV: "Cape Verde, Kap Verde",
  CZ: "Czech Republic, Tschechische Republik, Tschechei",
  DE: "Federal Republic of Germany, Bundesrepublik Deutschland, BRD",
  DO: "Dominican Rep",
  EG: "Egypt Arab Rep",
  FM: "Micronesia Fed Sts, Micronesia (Federated States of)",
  GB: "UK, Great Britain, Britain, Großbritannien, Grossbritannien, England, United Kingdom of Great Britain and Northern Ireland",
  GM: "Gambia, The Gambia",
  GR: "EL, Hellas",
  HK: "Hong Kong, Hongkong, Hong Kong SAR China",
  IR: "Iran Islamic Rep, Iran (Islamic Republic of)",
  KG: "Kyrgyz Republic, Kirgistan",
  KN: "St Kitts and Nevis",
  KP: "Korea Dem People's Rep, Democratic People's Republic of Korea, DPRK",
  KR: "Korea Rep, Republic of Korea, Republik Korea",
  LA: "Lao PDR, Lao People's Democratic Republic",
  LC: "St Lucia",
  MD: "Republic of Moldova, Moldawien, Republik Moldau",
  MK: "Macedonia, Mazedonien, Republic of North Macedonia",
  MM: "Burma, Birma, Myanmar",
  MO: "Macao, Macau, Macao SAR China",
  NR: "Naoero",
  NL: "Holland, The Netherlands",
  PS: "Palestine, Palästina, State of Palestine, West Bank and Gaza",
  RU: "Russian Federation, Russische Föderation",
  SK: "Slovak Republic, Slowakische Republik",
  ST: "Sao Tome and Principe",
  SY: "Syrian Arab Republic",
  SZ: "Swaziland, Swasiland",
  TL: "East Timor, Osttimor",
  TR: "Turkey, Turkiye, Türkei",
  TZ: "United Republic of Tanzania",
  US: "United States of America, America, Amerika, U.S., U.S.A., Vereinigte Staaten von Amerika",
  PR: "Puerto Rico (US)",
  MF: "St Martin (French part)",
  SX: "Sint Maarten (Dutch part)",
  SO: "Somalia Fed Rep",
  VA: "Vatican, Vatikan, Holy See",
  VC: "St Vincent and the Grenadines",
  VE: "Venezuela RB, Venezuela (Bolivarian Republic of)",
  VI: "Virgin Islands (U.S.)",
  VN: "Viet Nam",
  YE: "Yemen Rep",
};

function spell(text: string): string {
  const words = text
    .toLowerCase()
    .replaceAll("ß", "ss")
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replaceAll("&", " and ")
    .replace(/[.'’`]/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .replace(/\bst\b/g, "saint")
    .trim();
  // Only between other words: AND alone is the code of Andorra.
  const short = words
    .replace(/\b(the|and|und)\b/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return short || words;
}

export const countries: Country[] = [];
const byName = new Map<string, Country>();
for (const [alpha2, alpha3, id, english, german] of table) {
  const country = { id, alpha3, english, german };
  countries.push(country);
  const names = [alpha2, alpha3, english, german, ...(otherNames[alpha2]?.split(", ") ?? [])];
  for (const name of names) {
    byName.set(spell(name), country);
    // German is often typed without the dots: Oesterreich, Tuerkei.
    byName.set(
      spell(name.replace(/[äöü]/gi, (letter) => `${letter.normalize("NFD")[0]}e`)),
      country,
    );
  }
}

export const nameIn = (language: Language, country: Country) =>
  language === "de" ? country.german : country.english;

/** The country for a name in English or German, or for a two- or three-letter code. */
export function findCountry(text: string): Country | undefined {
  return byName.get(spell(text));
}

function difference(a: string, b: string): number {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++)
      next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    row = next;
  }
  return row[b.length];
}

/** Up to three countries that an unknown name could mean, the closest first. */
export function similarCountries(text: string): Country[] {
  const wanted = spell(text);
  if (wanted.length < 4) return [];
  const scores = new Map<Country, number>();
  for (const [name, country] of byName) {
    if (name.length < 4) continue;
    const contained = ` ${name} `.includes(` ${wanted} `) || ` ${wanted} `.includes(` ${name} `);
    const score = contained ? 0.1 : difference(wanted, name) / Math.max(wanted.length, name.length);
    if (score <= 0.34) scores.set(country, Math.min(score, scores.get(country) ?? 1));
  }
  return [...scores]
    .sort((a, b) => a[1] - b[1])
    .slice(0, 3)
    .map(([country]) => country);
}
