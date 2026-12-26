import { Effect } from 'effect';
import { WidgetPlacement } from '@marketplace/core/configuration/util';
import { COUNTRIES } from '@marketplace/core/localization/util';
import { CASE_TOPIC_OPTIONS } from '@marketplace/entities/case/model';
import { CLAIM_REASON_OPTIONS } from '@marketplace/entities/claim/model';
import { indexBy } from '@marketplace/toolkit/collections';
import { slugify } from '@marketplace/toolkit/text';
import { Unreadable } from '@marketplace/server/http';
import { Item, OpenMarket } from '@marketplace/server/open-market';
import type { Happened } from './happened';
import { madeUpNumber } from './made-up-number';
import { Audience } from './report-access';

/** What a number can be split into. The most of it comes first. */
export interface Part {
  readonly id: string;
  readonly label: string;
}

const named = (...labels: string[]): readonly Part[] =>
  labels.map((label) => ({ id: slugify(label), label }));

/** The same everywhere. */
const FIXED: Readonly<Record<string, readonly Part[]>> = {
  country: named(
    'Germany',
    'Spain',
    'Austria',
    'Switzerland',
    'Italy',
    'France',
  ),
  device: named('Phone', 'Desktop', 'Tablet'),
  source: named(
    'Search engines',
    'Direct',
    'Newsletter',
    'Social media',
    'Ads',
    'Other sites',
  ),
  channel: named(
    'Search engines',
    'Ads',
    'Social media',
    'Newsletter',
    'Friends',
    'Other sites',
  ),
  place: named(
    'Search results',
    'Start page',
    'Categories',
    'Collections',
    'Guides',
  ),
  reason: CLAIM_REASON_OPTIONS.map(({ value, label }) => ({
    id: value,
    label,
  })),
  topic: CASE_TOPIC_OPTIONS.map(({ value, label }) => ({ id: value, label })),
};

/** One of the parts that are the same everywhere, by its id. */
export const nameOfPart = (by: 'source' | 'device', id: string): Part =>
  FIXED[by].find((part) => part.id === id) ?? { id, label: id };

/** Sources write `DE`, and people read "Germany". */
export function countryOf(code: string): Part {
  const label = COUNTRIES.find(({ value }) => value === code)?.label ?? code;
  return { id: slugify(label), label };
}

/** The searches that found nothing. */
const MISSED = 'missed-searches';

interface Asked {
  readonly metric: string;
  readonly market: OpenMarket;
  readonly audience: Audience;
  readonly hasRealPeople: boolean;
}

/** What comes from the market. A seller only finds their own listings, and no other sellers. */
const FROM_MARKET: Readonly<
  Record<string, (asked: Asked) => Effect.Effect<readonly Part[]>>
> = {
  listing: (asked) =>
    Effect.map(listingsOf(asked, 'live'), (items) =>
      items.map((item) => partOf(item, 'title')),
    ),
  // Somebody saw what is sold before, and looks for it in vain now.
  term: (asked) =>
    Effect.map(
      listingsOf(asked, asked.metric === MISSED ? 'sold' : 'live'),
      searchesFor,
    ),
  category: ({ market }) =>
    Effect.map(
      market.data.all('category', { filters: { status: 'visible' } }),
      (categories) => categories.map((item) => partOf(item, 'name')),
    ),
  seller: ({ market, audience }) =>
    audience.sellerId
      ? Effect.succeed([])
      : Effect.map(market.data.all('seller', { sort: '-sales' }), (sellers) =>
          sellers.map((item) => partOf(item, 'name')),
        ),
  widget: ({ market }) =>
    Effect.map(market.configuration, ({ pages }) => widgetsOn(pages)),
};

/**
 * Of all the things that happened, those that belong to each part. A record
 * says itself what was sold, by whom and to where. The rest, such as the way
 * somebody came here, is guessed once for each record and stays the same. Where
 * people are real nothing is guessed, and what nobody knows is in no part.
 */
export const splitBy = Effect.fnUntraced(function* (
  by: string,
  happened: readonly Happened[],
  asked: Asked,
) {
  const partsOf = yield* partsOfEach(by, happened, asked);
  const split = new Map<string, { part: Part; happened: Happened[] }>();
  for (const one of happened) {
    for (const part of partsOf(one)) {
      const there = split.get(part.id);
      if (there) there.happened.push(one);
      else split.set(part.id, { part, happened: [one] });
    }
  }
  return split;
});

type PartsOf = (one: Happened) => readonly Part[];

const partsOfEach = Effect.fnUntraced(function* (
  by: string,
  happened: readonly Happened[],
  asked: Asked,
): Effect.fn.Return<PartsOf, Unreadable> {
  const { data } = asked.market;
  if (by === 'listing') return ({ listings = [] }) => listings;
  if (by === 'seller') {
    // Nobody hears of other sellers.
    if (asked.audience.sellerId) return () => [];
    return ({ seller }) => (seller ? [seller] : []);
  }
  if (by === 'category') {
    const found = yield* data.find('listing', idsOf(happened, listingIdsOf));
    const categories = new Map(
      found.map((item) => [
        item.id,
        { id: String(item['categoryId']), label: String(item['categoryName']) },
      ]),
    );
    return (one) => {
      const theirs = listingIdsOf(one).flatMap(
        (id) => categories.get(id) ?? [],
      );
      return [...indexBy(theirs, ({ id }) => id).values()];
    };
  }

  const addresses = by === 'country' ? idsOf(happened, addressIdsOf) : [];
  const countries = new Map(
    (yield* data.find('address', addresses)).map((item) => [
      item.id,
      [countryOf(String(item['country']))],
    ]),
  );
  const possible = yield* partsBy(by, asked);
  return ({ id, addressId, parts = {} }) => {
    if (parts[by]) return [parts[by]];
    const country = countries.get(addressId ?? '');
    if (country || asked.hasRealPeople) return country ?? [];
    return guess(possible, `${by} ${id}`);
  };
});

const listingIdsOf = ({ listings = [] }: Happened) =>
  listings.map(({ id }) => id);

const addressIdsOf = ({ addressId }: Happened) =>
  addressId ? [addressId] : [];

const idsOf = (
  happened: readonly Happened[],
  toIds: (one: Happened) => readonly string[],
) => [...new Set(happened.flatMap(toIds))];

/** Whether that is how somebody came here, for whom nobody wrote it down. */
export const isGuessed = (by: string, part: string, about: string) =>
  guess(FIXED[by], `${by} ${about}`).some(({ id }) => id === part);

/** One of them, and more often one of the first. */
function guess(parts: readonly Part[], about: string): readonly Part[] {
  let left = madeUpNumber(about, 0, 1);
  const found = parts.findIndex((_, index) => {
    left -= shareOf(index, parts.length);
    return left < 0;
  });
  return parts.slice(found).slice(0, 1);
}

/** Each part has a bit less than the one before, and all of them are the whole. */
export function shareOf(index: number, count: number): number {
  const factor = 0.72;
  return (factor ** index * (1 - factor)) / (1 - factor ** count);
}

/** Everything a number can be split by. The steps to an order are numbers of their own. */
export const SPLITS: ReadonlySet<string> = new Set([
  ...Object.keys(FIXED),
  ...Object.keys(FROM_MARKET),
  'step',
]);

/** @param by such as `country` or `listing` */
export const partsBy = Effect.fnUntraced(function* (by: string, asked: Asked) {
  if (Object.hasOwn(FIXED, by)) return FIXED[by];
  if (!Object.hasOwn(FROM_MARKET, by)) {
    return yield* new Unreadable({ message: "Numbers can't be split by this" });
  }
  return yield* FROM_MARKET[by](asked);
});

const listingsOf = ({ market, audience }: Asked, status: string) =>
  market.data.all('listing', {
    sort: '-views',
    filters: {
      status,
      ...(audience.sellerId ? { sellerId: audience.sellerId } : {}),
    },
  });

/**
 * One part, and its place in the order. A listing that is sold or paused has
 * numbers as well, though it isn't among the ones that sell.
 */
export const findPart = Effect.fnUntraced(function* (
  by: string,
  id: string,
  asked: Asked,
) {
  const parts = yield* partsBy(by, asked);
  const index = parts.findIndex((part) => part.id === id);
  const count = parts.length;
  if (index >= 0) return { part: parts[index], index, count };
  if (by !== 'listing') return undefined;
  const { sellerId } = asked.audience;
  const others = yield* asked.market.data.all('listing', {
    filters: sellerId ? { sellerId } : {},
  });
  const other = others.find((item) => item.id === id);
  return other && { part: partOf(other, 'title'), index: count, count };
});

export const partOf = (item: Item, field: string): Part => ({
  id: item.id,
  label: String(item[field]),
});

function searchesFor(items: readonly Item[]): readonly Part[] {
  const searches = items.map((item) => asSearch(String(item['title'])));
  return named(...new Set(searches));
}

/** People type two words, and nobody bothers with capitals. */
const asSearch = (title: string) =>
  title
    .replace(/[,:].*/, '')
    .split(' ')
    .slice(0, 2)
    .join(' ')
    .toLowerCase();

/** Every widget a market has put somewhere, wherever in its pages that is. */
export function widgetsOn(pages: unknown): readonly Part[] {
  const names = new Set<string>();
  JSON.stringify(pages, (key, value: WidgetPlacement['widget']) => {
    if (key === 'widget' && typeof value === 'string') names.add(value);
    return value;
  });
  return [...names].map((name) => ({ id: name, label: titleOf(name) }));
}

/** `listing/details/key-facts` → `Key facts` */
function titleOf(widget: string): string {
  const words = widget.slice(widget.lastIndexOf('/') + 1).replaceAll('-', ' ');
  return words.charAt(0).toUpperCase() + words.slice(1);
}
