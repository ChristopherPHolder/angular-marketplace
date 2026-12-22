import type { Coordinates } from '@marketplace/toolkit/geometry';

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
  city('Eastmere', 'AT', '10200', 44.12, -30.21),
  city('Northfield', 'DE', '20311', 44.38, -30.46),
  city('Lindenau', 'DE', '44010', 44.05, -30.77),
  city('Port Alder', 'ES', '30150', 43.81, -30.34),
  city('Westbrook', 'CH', '80331', 44.2, -31.02),
  city('Rivermouth', 'IT', '51090', 43.88, -30.93),
  city('Hollowdale', 'AT', '62700', 44.44, -30.86),
  city('Saint Orla', 'ES', '73400', 43.95, -30.08),
];

const STREETS =
  'Harbour Street,Mill Lane,Orchard Road,Station Square,Lantern Way,Copper Row,Juniper Walk,Old Market,Ferry Quay,Chapel Hill,Weaver Street,Linden Avenue'.split(
    ',',
  );
export const streetName = (number: number): string =>
  `${((number * 7) % 96) + 1} ${STREETS[number % STREETS.length]}`;
export const STREET_NAMES: readonly string[] = STREETS;
