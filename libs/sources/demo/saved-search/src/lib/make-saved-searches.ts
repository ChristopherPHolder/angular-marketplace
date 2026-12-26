import { writtenSearch } from '@marketplace/core/search/util';
import type { SavedSearch } from '@marketplace/entities/saved-search/model';
import type { DemoStart } from '@marketplace/sources/demo/connection';
import type { Chance } from '@marketplace/sources/made-up/world';

/** So many people look for something again and again. */
const PEOPLE = 12;
const EACH = 3;

/**
 * Saved searches on the first day, the same ones every time the server starts.
 * Each is about something the market really has.
 */
export function makeSavedSearches(
  demo: DemoStart,
  chance: Chance,
): readonly SavedSearch[] {
  const live = demo.world.listings.filter(({ status }) => status === 'live');
  // One of each category, so nobody saved the same twice.
  const about = [...new Map(live.map((one) => [one.categoryId, one])).values()];
  return demo.world.people.slice(0, PEOPLE).flatMap(({ id: userId }, person) =>
    about.slice(0, EACH).map((_, index): SavedSearch => {
      const listing = about[(person * EACH + index) % about.length];
      const seen = chance.between(2, 20);
      return {
        id: `demo:${person * EACH + index + 1}`,
        status: index === EACH - 1 ? 'quiet' : 'watching',
        userId,
        name: listing.categoryName,
        query: writtenSearch({
          text: '',
          filters: {
            categoryId: [listing.categoryId],
            ...(index % 2 && {
              price: { max: aLittleMore(listing.price.amount) },
            }),
          },
        }),
        savedAt: demo.at(-seen - chance.between(1, 60)),
        seenAt: demo.at(-seen),
      };
    }),
  );
}

const aLittleMore = (price: number): number => Math.ceil(price * 1.3);
