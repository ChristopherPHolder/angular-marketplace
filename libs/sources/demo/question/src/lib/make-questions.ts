import type { DemoMarket } from '@marketplace/sources/demo/connection';
import { type Chance } from '@marketplace/sources/made-up/world';
import type { Question } from '@marketplace/entities/question/model';

/** Without what is worked out each time: names that follow from the rest. */
export type QuestionRecord = Omit<
  Question,
  'askedByName' | 'listingName' | 'answeredByName'
>;

const ASKED = [
  ['Is it still available?', 'Yes, it is.'],
  ['Can I come and see it on Saturday?', 'Sure. Any time after ten.'],
  ['How old is it?', 'I have had it for about three years.'],
  ['Do you also send it?', 'Yes, well packed and insured.'],
  [
    'Is there anything wrong with it?',
    'Only what you see in the last picture.',
  ],
  [
    'Would you take a little less?',
    'For somebody who picks it up this week, yes.',
  ],
  ['Are the papers still there?', 'All of them, in a folder.'],
] as const;

/** Questions on the first day, the same ones every time the server starts. */
export function makeQuestions(
  demo: DemoMarket,
  chance: Chance,
): readonly QuestionRecord[] {
  return count(90, (number) => {
    const listing = chance.pick(demo.world.listings);
    const [text, answer] = ASKED[number % ASKED.length];
    const isAnswered = chance.happens(0.7);
    const days = chance.mostlyLow(0.2, 190);
    return {
      id: `demo:${number}`,
      status: isAnswered
        ? ('answered' as const)
        : chance.weighted({ open: 8, hidden: 1 }),
      text,
      askedById: demo.world.somebody(chance).id,
      listingId: listing.id,
      answer: isAnswered ? answer : undefined,
      answeredById: isAnswered
        ? demo.world.sellers.find(({ id }) => id === listing.sellerId)?.userId
        : undefined,
      helpful: Math.round(chance.mostlyLow(0, 30)),
      askedAt: demo.at(-days),
      answeredAt: isAnswered ? demo.at(-days * 0.9) : undefined,
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
