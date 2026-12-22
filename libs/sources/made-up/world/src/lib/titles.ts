import type { Chance } from './chance';
import type { Goods } from './goods';
import type { Language } from './languages';
import { City, onStreet, personName } from './made-up-names';
import { ONE_OF } from './words';

interface Named {
  readonly goods: Goods;
  /** What the market calls this kind of listing. */
  readonly label: string;
  /** What its category is called, such as "Rugs". */
  readonly kind?: string;
  readonly brand: string;
  readonly model: string;
  readonly city: City;
  readonly language: Language;
}

/** What somebody would write above it: one thing, in the language of the market. */
export function titleOf(
  { goods, label, kind = '', brand, model, city, language }: Named,
  chance: Chance,
): string {
  const what = ONE_OF[kind] ?? goods.noun?.[language] ?? label;
  if (goods.nature === 'place')
    return `${what} ${onStreet(chance.between(1, 90), language)}, ${city.name}`;
  if (goods.nature === 'service')
    return `${what} ${personName(chance.between(4, 80))}, ${city.name}`;
  const name = `${brand} ${model}`;
  if (chance.happens(0.5)) return name;
  // "Velmora Comet 4 sneaker", but "Sneaker Velmora Comet 4" and "Zapatilla Velmora Comet 4".
  return language === 'en'
    ? `${name} ${what.toLowerCase()}`
    : `${what} ${name}`;
}
