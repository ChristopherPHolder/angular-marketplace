import type { AttributeDefinition } from '@marketplace/core/catalog/util';
import type { Chance } from './chance';
import type { Goods, Motif } from './goods';
import type { InEveryLanguage, Language } from './languages';
import { WORDS } from './words';

interface Choice {
  readonly name: InEveryLanguage<string>;
  readonly values: readonly string[];
}

const SIZE: InEveryLanguage<string> = { en: 'Size', de: 'Größe', es: 'Talla' };
const COLOR: InEveryLanguage<string> = {
  en: 'Colour',
  de: 'Farbe',
  es: 'Color',
};
/** What else the same thing comes in, besides colours. */
const COMES_IN: Partial<Record<Motif, Choice>> = {
  shoe: {
    name: SIZE,
    values: ['36', '37', '38', '39', '40', '41', '42', '43', '44', '45'],
  },
  shirt: { name: SIZE, values: ['XS', 'S', 'M', 'L', 'XL'] },
  ring: { name: SIZE, values: ['50', '52', '54', '56', '58', '60'] },
  phone: {
    name: { en: 'Storage', de: 'Speicher', es: 'Memoria' },
    values: ['128 GB', '256 GB', '512 GB'],
  },
  plant: {
    name: { en: 'Pot', de: 'Topf', es: 'Maceta' },
    values: ['12 cm', '17 cm', '21 cm'],
  },
  plate: {
    name: { en: 'Weight', de: 'Gewicht', es: 'Peso' },
    values: ['250 g', '500 g', '1 kg'],
  },
};
const COLORED: readonly Motif[] = [
  'shoe',
  'shirt',
  'phone',
  'bag',
  'chair',
  'lamp',
  'speaker',
];
/** For the colours in `WORDS`, in the same order. */
const HEX = [
  '#22262b',
  '#f2efe8',
  '#26313f',
  '#3d5a45',
  '#d8c3a5',
  '#a4502f',
  '#b8bcc0',
];

/**
 * The versions of one thing, as `Colour=Sand #d8c3a5; Size=41 | 4 | 1`: what it is,
 * how many are left, and its picture. The first one left is the listing itself.
 * Nothing for what there is only one of, such as a house or a used car.
 */
export function versionsOf(
  {
    goods: { motif, nature },
    definitions,
    attributes,
    language,
  }: {
    readonly goods: Goods;
    readonly definitions: readonly AttributeDefinition[];
    readonly attributes: Readonly<Record<string, unknown>>;
    readonly language: Language;
  },
  chance: Chance,
): readonly string[] | undefined {
  const comesIn = COMES_IN[motif];
  if (nature !== 'thing' || (!comesIn && !COLORED.includes(motif)))
    return undefined;

  const ownOf = (type: string) => {
    const definition = definitions.find((one) => one.type === type);
    const own = definition && attributes[definition.name];
    return {
      options: definition?.options,
      own: typeof own === 'string' ? own : undefined,
    };
  };
  const colors = COLORED.includes(motif)
    ? twoColors(ownOf('colour').own, language, chance)
    : [undefined];
  const size = ownOf('size');
  const sizes = comesIn
    ? around(size.options ?? comesIn.values, size.own, chance)
    : { values: [undefined], own: 0 };

  return colors.flatMap((color, number) =>
    sizes.values.map((value, index) => {
      const told = [
        ...(color ? [`${COLOR[language]}=${color}`] : []),
        ...(comesIn && value ? [`${comesIn.name[language]}=${value}`] : []),
      ].join('; ');
      const isBeforeOwn = number === 0 && index < sizes.own;
      const isOwn = number === 0 && index === sizes.own;
      const left = isBeforeOwn
        ? 0
        : isOwn
          ? chance.between(1, 6)
          : chance.between(0, 8);
      return `${told} | ${left} | ${number + 1}`;
    }),
  );
}

/** Its own colour and another one. */
function twoColors(
  own: string | undefined,
  language: Language,
  chance: Chance,
): readonly string[] {
  const { colors } = WORDS[language];
  const first = own ?? chance.pick(colors);
  const second = chance.pick(colors.filter((color) => color !== first));
  return [first, second].map((color) => {
    const hex = HEX[colors.indexOf(color)];
    return hex ? `${color} ${hex}` : color;
  });
}

/** Four of them next to each other, and which one is its own. */
function around(
  all: readonly string[],
  own: string | undefined,
  chance: Chance,
) {
  const known = own === undefined ? -1 : all.indexOf(own);
  const at = known < 0 ? chance.between(0, all.length - 1) : known;
  const start = Math.max(0, Math.min(at - 1, all.length - 4));
  return { values: all.slice(start, start + 4), own: at - start };
}
