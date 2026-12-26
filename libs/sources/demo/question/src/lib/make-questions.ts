import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance, questionAbout } from '@marketplace/sources/made-up/world';
import type { Question } from '@marketplace/entities/question/model';

/** Without what is worked out each time: names that follow from the rest. */
export type QuestionRecord = Omit<
  Question,
  'askedByName' | 'listingName' | 'answeredByName'
>;

/** Questions on the first day, the same ones every time the server starts. */
export function makeQuestions(
  demo: DemoStart,
  chance: Chance,
): readonly QuestionRecord[] {
  return count(90, (number) => {
    const listing = chance.pick(demo.world.listings);
    const { question: text, answer } = questionAbout(
      listing,
      demo.world.language,
      chance,
    );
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
      // Within two days, and never later than now.
      answeredAt: isAnswered
        ? demo.at(-Math.max(days * 0.9 - 0.1, days - chance.mostlyLow(0.1, 2)))
        : undefined,
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
