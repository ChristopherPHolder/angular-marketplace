import type { Chance } from './chance';
import { reviewsAbout } from './talk-about';
import type { World, WorldListing } from './world';

/** What somebody wrote about a listing after they had it. */
export interface WorldReview {
  readonly id: string;
  readonly status: 'published' | 'pending' | 'hidden' | 'rejected';
  readonly listing: WorldListing;
  readonly authorId: string;
  readonly stars: number;
  readonly title: string;
  readonly text: string;
  readonly answer?: string;
  readonly pictures: WorldListing['pictures'];
  readonly verified: boolean;
  readonly helpful: number;
  readonly writtenAt: string;
}

/** What people have for sale, or once had. */
const REVIEWED: readonly WorldListing['status'][] = [
  'live',
  'reserved',
  'paused',
  'sold',
];

/** Some listings have many and some have none. Nobody writes two about the same one. */
export function makeReviews(
  {
    listings,
    people,
    sellers,
    language,
  }: Pick<World, 'listings' | 'people' | 'sellers' | 'language'>,
  now: Date,
  chance: Chance,
): readonly WorldReview[] {
  const ownerOf = new Map(sellers.map(({ id, userId }) => [id, userId]));
  return listings
    .filter(({ status }) => REVIEWED.includes(status))
    .flatMap((listing) => {
      const owner = ownerOf.get(listing.sellerId);
      const said = reviewsAbout(listing, language, chance);
      const writers = chance.some(
        people.filter(({ id }) => id !== owner),
        said.length,
      );
      const since = Date.parse(listing.publishedAt);
      return said
        .slice(0, writers.length)
        .map(({ stars, title, text, answer }, index) => {
          const verified = chance.happens(0.8);
          const status = chance.weighted({
            published: 16,
            // Whoever bought it here waits for nobody.
            pending: verified ? 0 : 6,
            hidden: 1,
            rejected: 1,
          });
          return {
            status,
            listing,
            authorId: writers[index].id,
            stars,
            title,
            text,
            answer:
              status === 'published' && chance.happens(0.3)
                ? answer
                : undefined,
            pictures: chance.happens(0.25) ? listing.pictures.slice(1, 3) : [],
            verified,
            helpful:
              status === 'pending' ? 0 : Math.round(chance.mostlyLow(0, 40)),
            // Not before there was anything to write about.
            writtenAt: new Date(
              now.getTime() - (now.getTime() - since) * chance.next(),
            ).toISOString(),
          };
        });
    })
    .map((review, index) => ({ ...review, id: `demo:${index + 1}` }));
}
