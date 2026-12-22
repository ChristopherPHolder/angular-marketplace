/** What the picture shows. */
export type Motif =
  | 'appliance'
  | 'bag'
  | 'bicycle'
  | 'boat'
  | 'book'
  | 'bottle'
  | 'box'
  | 'camera'
  | 'car'
  | 'chair'
  | 'coin'
  | 'frame'
  | 'gear'
  | 'house'
  | 'instrument'
  | 'lamp'
  | 'landscape'
  | 'paw'
  | 'person'
  | 'phone'
  | 'plane'
  | 'plant'
  | 'plate'
  | 'record'
  | 'ring'
  | 'screen'
  | 'shirt'
  | 'shoe'
  | 'speaker'
  | 'ticket'
  | 'tool'
  | 'truck'
  | 'watch';

export type Per = 'once' | 'hour' | 'night' | 'week' | 'month' | 'kilogram';

/** What we can guess about a kind of listing from what a market calls it. */
export interface Goods {
  readonly motif: Motif;
  /** What most of them cost, in whole euros or whatever the market uses. */
  readonly from: number;
  readonly to: number;
  readonly per: Per;
  /** `place` and `service` have no brand and no model. */
  readonly nature: 'thing' | 'place' | 'service';
}

const thing = (
  words: RegExp,
  motif: Motif,
  from: number,
  to: number,
  per: Per = 'once',
) => ({ words, goods: { motif, from, to, per, nature: 'thing' } }) as const;
const place = (
  words: RegExp,
  motif: Motif,
  from: number,
  to: number,
  per: Per = 'once',
) => ({ words, goods: { motif, from, to, per, nature: 'place' } }) as const;
const service = (
  words: RegExp,
  motif: Motif,
  from: number,
  to: number,
  per: Per = 'once',
) => ({ words, goods: { motif, from, to, per, nature: 'service' } }) as const;

/** The first that fits wins, so the narrow ones come first. */
const KNOWN: readonly { readonly words: RegExp; readonly goods: Goods }[] = [
  thing(/\b(part|tyre|spare)s?\b/, 'gear', 8, 640),
  thing(/campers?|motorhome/, 'truck', 14_000, 96_000),
  thing(/truck|lorr|trailer/, 'truck', 12_000, 140_000),
  thing(/tractor|farm|harvester|excavator/, 'truck', 9_000, 190_000),
  thing(/motor-?(bike|cycle)|scooter|moped/, 'bicycle', 900, 19_000),
  thing(/bike|bicycle/, 'bicycle', 120, 5_200),
  thing(/\b(car|van|suv|vehicle)s?\b/, 'car', 4_800, 68_000),
  thing(/boat|yacht|sail/, 'boat', 3_000, 320_000),
  thing(/aircraft|plane|helicopter|glider/, 'plane', 45_000, 900_000),
  place(/parking|storage|garage/, 'box', 40, 260, 'month'),
  place(/holiday|cabin|hotel|\bstay|guest ?house/, 'house', 60, 420, 'night'),
  place(
    /office|commercial|warehouse|shop space|retail space/,
    'house',
    900,
    12_000,
    'month',
  ),
  place(
    /(home|house|flat|apartment|property|room)s?[ -](rental|to rent|for rent|to let)|\brent(al)?s?[ -](home|house|flat|apartment)|flat ?share|\brooms?\b/,
    'house',
    480,
    3_400,
    'month',
  ),
  thing(/equipment|\bhire\b|\brental/, 'tool', 25, 900, 'week'),
  place(
    /apartment|\bflats?\b|house(?!hold)|\bhomes?\b(?!.*(decor|goods|service))|villa|property|real estate/,
    'house',
    145_000,
    1_200_000,
  ),
  place(/\bland\b|\bplots?\b|field|forest/, 'landscape', 30_000, 600_000),
  service(/business|franchise/, 'house', 40_000, 900_000),
  thing(/shoe|sneaker|boot|trainer/, 'shoe', 35, 340),
  thing(/watch/, 'watch', 90, 12_000),
  thing(/jewel|\brings?\b|necklace|bracelet/, 'ring', 60, 6_500),
  thing(/\bbags?\b|backpack|purse/, 'bag', 45, 3_400),
  thing(/cloth|fashion|dress|shirt|jacket|wear|costume/, 'shirt', 12, 260),
  thing(/beauty|cosmetic|cream|perfume|skincare/, 'bottle', 6, 95),
  thing(/phone|mobile(?! plan)/, 'phone', 90, 1_200),
  service(/mobile plan|tariff|sim\b/, 'phone', 6, 60, 'month'),
  thing(/camera|lens/, 'camera', 120, 3_800),
  thing(/audio|speaker|headphone|turntable|hi-?fi/, 'speaker', 35, 1_900),
  thing(
    /website|domain|software|app\b|licen[cs]e|template|font|digital/,
    'screen',
    9,
    490,
  ),
  thing(/computer|laptop|tablet|monitor|electronic/, 'screen', 180, 2_900),
  thing(/game|console/, 'screen', 9, 520),
  thing(/record|vinyl|\bcds?\b/, 'record', 6, 120),
  service(/course|class|lesson|workshop|tutor/, 'book', 25, 590),
  thing(/book|comic|magazine/, 'book', 3, 60),
  thing(/appliance|fridge|oven|washing/, 'appliance', 90, 1_700),
  thing(/lamp|decor|\brugs?\b|vase|light/, 'lamp', 14, 420),
  thing(/furniture|sofa|chair|table|desk|shelf|bed\b/, 'chair', 45, 2_400),
  thing(/plant|flower|garden|seed/, 'plant', 4, 120),
  thing(/material|timber|tile|brick/, 'box', 3, 240),
  thing(/tool|drill|saw|craft/, 'tool', 9, 690),
  thing(/wine|spirit|beer|drink/, 'bottle', 6, 190),
  service(/restaurant|menu|dish|meal|catering/, 'plate', 8, 38),
  thing(/pharma|medicine|vitamin|health product/, 'bottle', 4, 48),
  thing(/grocer|food|cheese|bread|vegetable|fruit/, 'plate', 2, 24, 'kilogram'),
  thing(/livestock|cattle|horse|sheep|poultry/, 'paw', 90, 9_500),
  thing(/\bpets?\b|dog|cat\b|cats|pupp|kitten|animal/, 'paw', 40, 1_800),
  thing(/instrument|guitar|piano|violin/, 'instrument', 80, 6_500),
  thing(/\bart\b|painting|print|sculpture/, 'frame', 60, 14_000),
  thing(/antique|collect|coin|stamp|trading card/, 'coin', 8, 4_200),
  service(/ticket|event|concert|festival/, 'ticket', 14, 210),
  service(/travel|trip|tour|experience/, 'landscape', 35, 2_400),
  service(/\bjobs?\b|vacanc|position/, 'person', 2_300, 7_600, 'month'),
  service(/wedding|venue|performer/, 'ticket', 240, 6_000),
  service(/fitness|gym|membership/, 'person', 19, 95, 'month'),
  service(
    /service|freelanc|consult|clean|repair|care|translat|writing|doctor|therap/,
    'person',
    22,
    110,
    'hour',
  ),
  thing(
    /machine|industrial|wholesale|energy|solar|medical/,
    'gear',
    250,
    38_000,
  ),
  thing(/toy|baby|sport|outdoor|gift|party/, 'box', 6, 480),
];

const ANYTHING: Goods = {
  motif: 'box',
  from: 15,
  to: 900,
  per: 'once',
  nature: 'thing',
};

/** @param words what a market calls it: the name of the listing type and its label */
export function goodsOf(...words: readonly string[]): Goods {
  const text = words.join(' ').toLowerCase().replaceAll('-', ' ');
  return KNOWN.find((one) => one.words.test(text))?.goods ?? ANYTHING;
}

/** A price somebody would really write down: 1,250 and not 1,247.31. */
export function roundPrice(price: number): number {
  if (price < 20) return Math.floor(price) + 0.9;
  const step = 10 ** Math.max(0, Math.floor(Math.log10(price)) - 1) / 2;
  return Math.max(1, Math.round(price / step) * step);
}
