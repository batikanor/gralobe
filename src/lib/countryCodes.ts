/**
 * Country codes and names
 * Maps numeric, alpha-2 and alpha-3 codes and names to the ids of the map data
 */

import table from "./countries.json";

export interface Country {
  /** ISO 3166-1 numeric code, which the map data uses. Kosovo has none in the standard, so it is XKX here. */
  id: string;
  alpha2: string;
  alpha3: string;
  english: string;
  german: string;
}

// Other common spellings: short forms, former names, and the names in the map
// data and in tables of the World Bank and the United Nations. Accents, case and
// dots don't matter.
const otherNames: Record<string, string> = {
  AE: "UAE, Emirates, Emirate, VAE",
  AG: "Antigua and Barb, Antigua",
  AX: "Åland",
  BA: "Bosnia, Bosnien, Bosnia and Herz",
  BO: "Bolivia (Plurinational State of), Plurinational State of Bolivia",
  BQ: "Bonaire Sint Eustatius and Saba, Bonaire",
  BY: "Weissrussland",
  CC: "Cocos Islands",
  CD: "DR Congo, DRC, Congo Dem Rep, Dem Rep Congo, Demokratische Republik Kongo, DR Kongo, Zaire, Congo (DRC)",
  CF: "CAR",
  CG: "Congo Rep, Republic of the Congo, Republik Kongo",
  CI: "Ivory Coast, Elfenbeinküste",
  CN: "PR China, People's Republic of China, Volksrepublik China, VR China",
  CV: "Kap Verde",
  CZ: "Czech Republic, Tschechische Republik, Tschechei",
  DE: "Federal Republic of Germany, Bundesrepublik Deutschland, BRD",
  EG: "Egypt Arab Rep",
  EH: "W Sahara",
  FK: "Falkland Islands (Malvinas), Malvinas",
  FM: "Micronesia Fed Sts, Micronesia (Federated States of), Federated States of Micronesia",
  FO: "Faeroe Is",
  GB: "UK, Great Britain, Britain, Großbritannien, England, United Kingdom of Great Britain and Northern Ireland",
  GQ: "Eq Guinea",
  GR: "EL, Hellas",
  GS: "S Geo and the Is, South Georgia",
  HK: "Hong Kong, Hongkong, Hong Kong SAR, Hong Kong China",
  HM: "Heard I and McDonald Is, Heard Island and McDonald Islands",
  IE: "Republic of Ireland",
  IO: "Br Indian Ocean Ter",
  IR: "Iran Islamic Rep, Islamic Republic of Iran",
  KG: "Kyrgyz Republic, Kirgistan",
  KP: "Korea Dem People's Rep, Democratic People's Republic of Korea, DPRK",
  KR: "Korea Rep, Republic of Korea, Republik Korea",
  LA: "Lao PDR, Lao People's Democratic Republic",
  LY: "Libyan Arab Jamahiriya",
  MD: "Republic of Moldova, Moldawien",
  MF: "St Martin (French part)",
  MK: "Macedonia, Mazedonien, Republic of North Macedonia, Former Yugoslav Republic of Macedonia",
  MM: "Burma, Birma",
  MO: "Macao, Macau, Macao SAR",
  MP: "N Mariana Is",
  NL: "Holland, Kingdom of the Netherlands",
  NR: "Naoero",
  PF: "Fr Polynesia",
  PN: "Pitcairn",
  PR: "Puerto Rico (US)",
  PS: "Palestine, Palästina, State of Palestine, West Bank and Gaza",
  RS: "Republic of Serbia",
  RU: "Russian Federation, Russische Föderation",
  SH: "Saint Helena Ascension and Tristan da Cunha",
  SJ: "Svalbard and Jan Mayen Islands",
  SK: "Slovak Republic, Slowakische Republik",
  SO: "Somalia Fed Rep",
  SS: "S Sudan",
  SX: "Sint Maarten (Dutch part)",
  SY: "Syrian Arab Republic",
  SZ: "Swaziland, Swasiland",
  TF: "Fr S Antarctic Lands",
  TL: "East Timor, Osttimor",
  TR: "Turkey",
  TT: "Trinidad",
  TW: "Taiwan Province of China, Chinese Taipei",
  TZ: "United Republic of Tanzania",
  UM: "US Minor Outlying Is, United States Minor Outlying Islands",
  US: "United States of America, America, Amerika, Vereinigte Staaten von Amerika",
  VA: "Vatican, Vatikan, Holy See, Holy See (Vatican City State)",
  VC: "St Vin and Gren, St Vincent",
  VE: "Venezuela RB, Venezuela (Bolivarian Republic of), Bolivarian Republic of Venezuela",
  VI: "Virgin Islands (U.S.)",
  VN: "Viet Nam",
  WF: "Wallis and Futuna Is",
  XK: "Republic of Kosovo, XKK, 383, 983",
  YE: "Yemen Rep",
};

/** Simplify a name for comparison: case, accents, dots and small words don't count. */
export function spell(text: string): string {
  const words = text
    .toLowerCase()
    .replaceAll("ß", "ss")
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replaceAll("&", " and ")
    .replace(/[.'’`]/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .replace(/\bst\b/g, "saint")
    .replace(/\brep\b/g, "republic")
    .replace(/\bdem\b/g, "democratic")
    // Not alone: IS is the code of Iceland.
    .replace(/(?<=\S )is\b/g, "islands")
    .trim();
  // Only between other words: AND is the code of Andorra.
  const short = words
    .replace(/\b(the|of|and|und)\b/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return short || words;
}

export const countries: Country[] = [];
/** Every known spelling of a code or name, simplified by `spell`. */
export const countryNames = new Map<string, Country>();
for (const [alpha2, alpha3, id, english, german] of table) {
  const country = { id, alpha2, alpha3, english, german };
  countries.push(country);
  const names = [id, alpha2, alpha3, english, german, ...(otherNames[alpha2]?.split(", ") ?? [])];
  for (const name of names) {
    countryNames.set(spell(name), country);
    // German is often typed without the dots: Oesterreich, Tuerkei.
    const typed = name.replace(/[äöü]/gi, (letter) => `${letter.normalize("NFD")[0]}e`);
    countryNames.set(spell(typed), country);
  }
}

/** The country for a code or a name in English or German, if only one fits. */
export function findCountry(text: string): Country | undefined {
  // Many tables write "Korea, Republic of".
  const turned = text.replace(/^([^,]+),\s*(.+)$/, "$2 $1");
  return countryNames.get(spell(text)) ?? countryNames.get(spell(turned));
}

/**
 * Convert any country identifier to ISO 3166-1 numeric code
 * Supports: numeric codes, alpha-2, alpha-3, and common names
 */
export function toNumericCode(input: string): string {
  // If it's already a numeric code (3 digits), return as-is
  if (/^\d{1,3}$/.test(input)) {
    return input.padStart(3, "0");
  }

  // "Korea" alone has always meant South Korea in this library.
  return findCountry(input)?.id ?? (spell(input) === "korea" ? "410" : input);
}

/**
 * Normalize a values object/map to use numeric codes
 */
export function normalizeCountryValues(
  values: Record<string, number> | Map<string, number>,
): Record<string, number> {
  const result: Record<string, number> = {};

  if (values instanceof Map) {
    values.forEach((value, key) => {
      result[toNumericCode(key)] = value;
    });
  } else {
    Object.entries(values).forEach(([key, value]) => {
      result[toNumericCode(key)] = value;
    });
  }

  return result;
}
