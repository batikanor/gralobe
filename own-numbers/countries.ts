import {
  type Country,
  countries,
  countryNames,
  findCountry as findCodeOrName,
  spell,
} from "../src/lib/countryCodes";
import type { Language } from "./texts";

export { type Country, countries };

/** The country for a name or a letter code. A plain number in a list is a value. */
export const findCountry = (text: string) =>
  /^[\d\s.,]+$/.test(text) ? undefined : findCodeOrName(text);

export const nameIn = (language: Language, country: Country) =>
  language === "de" ? country.german : country.english;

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
  for (const [name, country] of countryNames) {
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

// Words in the names of regions and groups, as the World Bank, Eurostat, the
// United Nations and Our World in Data write them.
const groupWords =
  /\b(world|welt|income|einkommen|ida|ibrd|ifc|fcv|hipc|oecd|un|dividend|small states|developed countries|euro area|euro zone|eurozone|euroraum|european union|europäische union|arab world|africa|afrika|asia|asien|europe|europa|america|amerika|oceania|ozeanien|baltics|channel islands|kanalinseln)\b|^(eu|ea)\d\d|^not classified$/i;

/** Whether a name means several countries together, such as "Euro area". */
export function isGroup(text: string): boolean {
  if (!groupWords.test(text)) return false;
  // "Sout Africa" is a typing mistake.
  const name = spell(text);
  return ![...countryNames.keys()].some(
    (known) =>
      known.length > 4 && Math.abs(known.length - name.length) < 2 && difference(known, name) < 2,
  );
}
