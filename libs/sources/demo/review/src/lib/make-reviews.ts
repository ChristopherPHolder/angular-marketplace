import type { DemoMarket } from '@marketplace/sources/demo/connection';
import { type Chance } from '@marketplace/sources/made-up/world';
import type { Review } from '@marketplace/entities/review/model';

/** Without what is worked out each time: names that follow from the rest. */
export type ReviewRecord = Omit<
  Review,
  'authorName' | 'listingName' | 'sellerName'
>;

/** Most people are happy, as everywhere. */
const SAID = [
  [
    5,
    'Better than expected',
    'It looks exactly like in the pictures and works perfectly.',
  ],
  [5, 'Would buy again', 'Friendly, quick and carefully packed.'],
  [5, 'A real find', 'I had been looking for this for two years.'],
  [5, 'Perfect', 'Nothing to add. Thank you!'],
  [
    4,
    'Very good',
    'A small scratch nobody mentioned, everything else is great.',
  ],
  [4, 'Happy with it', 'Took a day longer than promised, but worth the wait.'],
  [4, 'Recommended', 'Easy to talk to, and it was ready when I came.'],
  [
    3,
    'It’s all right',
    'Does what it should. For the price I expected a little more.',
  ],
  [
    2,
    'Needs work',
    'It was dirty and one part was missing. They sent it later.',
  ],
  [
    1,
    'Not as described',
    'It did not work when it arrived, and I waited a week for an answer.',
  ],
] as const;

/** Reviews on the first day, the same ones every time the server starts. */
export function makeReviews(
  demo: DemoMarket,
  chance: Chance,
): readonly ReviewRecord[] {
  return count(160, (number) => {
    const listing = chance.pick(demo.world.listings);
    const [rating, title, text] = chance.pick(SAID);
    return {
      id: `demo:${number}`,
      status: chance.weighted({
        published: 16,
        pending: 2,
        hidden: 1,
        rejected: 1,
      }),
      rating,
      title,
      text,
      authorId: demo.world.somebody(chance).id,
      listingId: listing.id,
      sellerId: listing.sellerId,
      pictures: chance.happens(0.2) ? listing.pictures.slice(1, 3) : [],
      verified: chance.happens(0.75),
      helpful: Math.round(chance.mostlyLow(0, 60)),
      answer: chance.happens(0.3)
        ? rating > 3
          ? 'Thank you! Enjoy it.'
          : 'We are sorry. Please write to us and we make it right.'
        : undefined,
      writtenAt: demo.at(-chance.mostlyLow(0, 400)),
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
