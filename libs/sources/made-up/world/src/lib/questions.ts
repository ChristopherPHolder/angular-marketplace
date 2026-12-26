import type { Chance } from './chance';
import { questionsAbout } from './talk-about';
import type { World, WorldListing } from './world';

/** What somebody wants to know about a listing before they buy it. */
export interface WorldQuestion {
  readonly id: string;
  readonly status: 'open' | 'answered' | 'hidden';
  readonly listing: WorldListing;
  readonly text: string;
  readonly askedById: string;
  readonly answer?: string;
  readonly answeredById?: string;
  readonly helpful: number;
  readonly askedAt: string;
  readonly answeredAt?: string;
}

const DAY = 86_400_000;
/** What people can look at, or once could. */
const ASKED_ABOUT: readonly WorldListing['status'][] = [
  'live',
  'reserved',
  'paused',
  'sold',
];

/** Some listings have many and some have none. Nobody asks what is answered there already. */
export function makeQuestions(
  {
    listings,
    people,
    sellers,
    language,
  }: Pick<World, 'listings' | 'people' | 'sellers' | 'language'>,
  now: Date,
  chance: Chance,
): readonly WorldQuestion[] {
  const ownerOf = new Map(sellers.map(({ id, userId }) => [id, userId]));
  return listings
    .filter(({ status }) => ASKED_ABOUT.includes(status))
    .flatMap((listing) => {
      const owner = ownerOf.get(listing.sellerId);
      const others = people.filter(({ id }) => id !== owner);
      const since = now.getTime() - Date.parse(listing.publishedAt);
      return questionsAbout(listing, language, chance).map(
        ({ question, answer }) => {
          const age = since * chance.next();
          // Hardly anybody waits for long.
          const waits = chance.happens(age < 2 * DAY ? 0.4 : 0.02);
          const status: WorldQuestion['status'] = waits
            ? 'open'
            : chance.weighted({ answered: 30, hidden: 1 });
          const took = Math.min(age, chance.mostlyLow(0.05, 2) * DAY);
          return {
            status,
            listing,
            text: question,
            askedById: chance.pick(others).id,
            ...(status === 'answered' && {
              answer,
              answeredById: owner,
              answeredAt: ago(now, age - took),
            }),
            helpful:
              status === 'answered' ? Math.round(chance.mostlyLow(0, 30)) : 0,
            askedAt: ago(now, age),
          };
        },
      );
    })
    .map((question, index) => ({ ...question, id: `demo:${index + 1}` }));
}

const ago = (now: Date, time: number): string =>
  new Date(now.getTime() - time).toISOString();
