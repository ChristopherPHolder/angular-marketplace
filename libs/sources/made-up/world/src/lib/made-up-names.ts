import type { Coordinates } from '@marketplace/toolkit/geometry';
import type { InEveryLanguage, Language } from './languages';

/** Nobody and nothing here is real. */
const FIRST =
  'Ada Milo Noor Ilse Bruno Tamsin Oskar Lena Jonah Priya Mateo Hanne Felix Yara Emil Nadia Theo Greta Samir Inez Karl Opal Ravi Selma Hugo Wren Dario Lotte Amir Freya Pavel Zora Anton Maeve Luis Edda Kofi Nell Viktor Sanna'.split(
    ' ',
  );
const LAST =
  'Field Brandt Vale Orrin Lindqvist Marsh Okafor Reiter Sorrel Tan Winther Alder Bosque Carrow Dunmore Ekholm Farrow Gessner Hartnell Ibarra Jessop Kestrel Lomax Moreau Niemand Ostrow Penhale Quill Rowntree Sable Thorne Umber Vasko Wexley Yarrow Zeller Birch'.split(
    ' ',
  );

/** Somebody with this number has the same name in every market. */
export const personName = (number: number): string =>
  `${FIRST[(number - 1) % FIRST.length]} ${LAST[(number - 1) % LAST.length]}`;

const SHOPS =
  'Harbour Supply,Fennwick & Finch,Studio Orrin,The Alder Room,Marrowby Trade,Northfield Depot,Little Lantern,Quillstone & Daughters,The Copper Kettle,Briarlow Works,Second Orbit,Mill Lane Goods,Oskelund Haus,Paper & Pine,Tarnwick Exchange,The Green Door,Station Square Store,Velmora Direct,Westbrook Collective,Eastmere Traders'.split(
    ',',
  );
export const shopName = (number: number): string => {
  const round = Math.floor((number - 1) / SHOPS.length);
  const name = SHOPS[(number - 1) % SHOPS.length];
  return round ? `${name} ${CITIES[(number * 3) % CITIES.length].name}` : name;
};

export const BRANDS =
  'Velmora,Tarnwick,Quillstone,Marrowby,Fennwick,Oskelund,Briarlow,Orrin,Kestrel & Co,Lumenary,Halvard Nine,Pellworth'.split(
    ',',
  );
export const MODELS =
  'Comet,Meridian,Harbour,Juniper,Atlas,Willow,Echo,Ridge,Solstice,Pilot,Nomad,Aria,Sable,Drift,Beacon,Clover'.split(
    ',',
  );

export interface City {
  readonly name: string;
  readonly country: string;
  readonly postalCode: string;
  readonly coordinates: Coordinates;
}

const city = (
  name: string,
  country: string,
  postalCode: string,
  latitude: number,
  longitude: number,
): City => ({
  name,
  country,
  postalCode,
  coordinates: { latitude, longitude },
});

/** Far out in the Atlantic, so nobody's front door is among them. */
export const CITIES: readonly City[] = [
  city('Eastmere', 'AT', '1020', 44.12, -30.21),
  city('Northfield', 'DE', '20311', 44.38, -30.46),
  city('Lindenau', 'DE', '44010', 44.05, -30.77),
  city('Port Alder', 'ES', '30150', 43.81, -30.34),
  city('Westbrook', 'CH', '8033', 44.2, -31.02),
  city('Rivermouth', 'IT', '51090', 43.88, -30.93),
  city('Hollowdale', 'AT', '6270', 44.44, -30.86),
  city('Saint Orla', 'ES', '73400', 43.95, -30.08),
];

/** Each with the words that say something is there. */
const STREETS: InEveryLanguage<
  readonly (readonly [name: string, there: string])[]
> = {
  en: 'Harbour Street,Mill Lane,Orchard Road,Station Square,Lantern Way,Copper Row,Juniper Walk,Old Market,Ferry Quay,Chapel Hill,Weaver Street,Linden Avenue'
    .split(',')
    .map((name) => [name, `on ${name}`]),
  de: [
    ['Hafenstraße', 'in der Hafenstraße'],
    ['Mühlengasse', 'in der Mühlengasse'],
    ['Obstgartenweg', 'im Obstgartenweg'],
    ['Bahnhofsplatz', 'am Bahnhofsplatz'],
    ['Laternenweg', 'im Laternenweg'],
    ['Kupfergasse', 'in der Kupfergasse'],
    ['Wacholderweg', 'im Wacholderweg'],
    ['Alter Markt', 'am Alten Markt'],
    ['Fährkai', 'am Fährkai'],
    ['Kapellenberg', 'am Kapellenberg'],
    ['Webergasse', 'in der Webergasse'],
    ['Lindenallee', 'in der Lindenallee'],
  ],
  es: [
    ['Calle del Puerto', 'en la calle del Puerto'],
    ['Callejón del Molino', 'en el callejón del Molino'],
    ['Camino del Huerto', 'en el camino del Huerto'],
    ['Plaza de la Estación', 'en la plaza de la Estación'],
    ['Calle del Farol', 'en la calle del Farol'],
    ['Calle del Cobre', 'en la calle del Cobre'],
    ['Paseo del Enebro', 'en el paseo del Enebro'],
    ['Plaza del Mercado Viejo', 'en la plaza del Mercado Viejo'],
    ['Muelle del Ferry', 'en el muelle del Ferry'],
    ['Cuesta de la Capilla', 'en la cuesta de la Capilla'],
    ['Calle de los Tejedores', 'en la calle de los Tejedores'],
    ['Avenida de los Tilos', 'en la avenida de los Tilos'],
  ],
};

/** The same twelve streets everywhere, as people there call them. */
export const streetNames = (language: Language): readonly string[] =>
  STREETS[language].map(([name]) => name);

/** "on Mill Lane", "am Alten Markt" */
export const onStreet = (number: number, language: Language): string => {
  const [, there] = STREETS[language][number % STREETS[language].length];
  return there;
};

/** A street with a house number, in the order people there write it. */
export const streetName = (number: number, language: Language): string => {
  const [street] = STREETS[language][number % STREETS[language].length];
  const house = ((number * 7) % 96) + 1;
  return {
    en: `${house} ${street}`,
    de: `${street} ${house}`,
    es: `${street}, ${house}`,
  }[language];
};
