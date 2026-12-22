import type { DemoMarket } from '@marketplace/sources/demo/connection';
import {
  type Chance,
  draw,
  CITIES,
  personName,
} from '@marketplace/sources/made-up/world';
import type { Guide } from '@marketplace/entities/guide/model';

const IDEAS = [
  ['{what}: how to choose', 'article', 'Buying'],
  ['Ten questions before you buy: {what}', 'checklist', 'Buying'],
  ['{what}: a fair price', 'article', 'Prices'],
  ['Good pictures for {what}', 'video', 'Selling'],
  ['An evening about {what}', 'event', 'Events'],
  ['Looking after {what}', 'article', 'Care'],
  ['Selling {what} without stress', 'checklist', 'Selling'],
] as const;
const SECTIONS = [
  [
    'Start with what you need',
    'Write down what it has to do, and what would only be nice. It keeps you calm when something shiny comes along.',
  ],
  [
    'Look closely',
    'Ask for a picture of the part that wears out first. Somebody with nothing to hide sends it the same day.',
  ],
  [
    'Agree on everything in writing',
    'Price, day and place. A short message is enough, and both of you can find it again.',
  ],
] as const;

/** Guides on the first day, the same ones every time the server starts. */
export function makeGuides(demo: DemoMarket, chance: Chance): readonly Guide[] {
  const types = demo.world.categories.filter(({ parentId }) => !parentId);
  return count(60, (number) => {
    const [pattern, kind, topic] = IDEAS[(number - 1) % IDEAS.length];
    const { name, goods } = types[number % types.length];
    const isEvent = kind === 'event';
    const status = chance.weighted({ published: 8, draft: 1, archived: 1 });
    const place = CITIES[number % CITIES.length].name;
    return {
      id: `demo:${number}`,
      title: `${pattern.replace('{what}', name)}${number > IDEAS.length ? `, part ${Math.ceil(number / IDEAS.length)}` : ''}`,
      status,
      kind,
      topic,
      summary: 'What to look at, what to ask and when to walk away.',
      sections: SECTIONS.map(([heading, text]) => ({ heading, text })),
      cover: draw({
        motif: isEvent ? 'ticket' : goods.motif,
        hue: (number * 41) % 360,
        view: number % 2,
        alt: name,
      }),
      authorName: personName(chance.pick([3, 27, 54])),
      minutes: chance.between(2, 14),
      startsAt: isEvent ? demo.at(chance.between(2, 80)) : undefined,
      place: isEvent ? `The Green Door, ${place}` : undefined,
      views: Math.round(chance.mostlyLow(30, 9_000)),
      publishedAt:
        status === 'draft' ? undefined : demo.at(-chance.mostlyLow(1, 300)),
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
