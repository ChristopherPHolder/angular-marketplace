import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance, reviewAbout } from '@marketplace/sources/made-up/world';
import type { Review } from '@marketplace/entities/review/model';

/** Without what is worked out each time: names that follow from the rest. */
export type ReviewRecord = Omit<
  Review,
  'authorName' | 'listingName' | 'sellerName'
>;

/** Reviews on the first day, the same ones every time the server starts. */
export function makeReviews(
  demo: DemoStart,
  chance: Chance,
): readonly ReviewRecord[] {
  return count(160, (number) => {
    const listing = chance.pick(demo.world.listings);
    const said = reviewAbout(listing, demo.world.language, chance);
    const { stars: rating, title, text } = said;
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
      answer: chance.happens(0.3) ? said.answer : undefined,
      writtenAt: demo.at(-chance.mostlyLow(0, 400)),
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
