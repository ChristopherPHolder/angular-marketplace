import { WidgetPlacement } from '@marketplace/core/configuration/util';
import { CASE_TOPIC_OPTIONS } from '@marketplace/entities/case/model';
import { CLAIM_REASON_OPTIONS } from '@marketplace/entities/claim/model';
import { slugify } from '@marketplace/toolkit/text';
import { Item } from '../data/entity-access';
import { HttpError } from '@marketplace/server/http';
import { OpenMarket } from '../markets/open-market';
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

/** The searches that found nothing. */
const MISSED = 'missed-searches';

interface Asked {
  readonly metric: string;
  readonly market: OpenMarket;
  readonly audience: Audience;
}

/** What comes from the market. A seller only finds their own listings, and no other sellers. */
const FROM_MARKET: Readonly<
  Record<string, (asked: Asked) => Promise<readonly Part[]> | readonly Part[]>
> = {
  listing: async (asked) =>
    (await listingsOf(asked, 'live')).map((item) => partOf(item, 'title')),
  // Somebody saw what is sold before, and looks for it in vain now.
  term: async (asked) =>
    searchesFor(
      await listingsOf(asked, asked.metric === MISSED ? 'sold' : 'live'),
    ),
  category: async ({ market }) => {
    const visible = { filters: { status: 'visible' } };
    const categories = await market.data.all('category', visible);
    return categories.map((item) => partOf(item, 'name'));
  },
  seller: async ({ market, audience }) => {
    if (audience.sellerId) return [];
    const sellers = await market.data.all('seller', { sort: '-sales' });
    return sellers.map((item) => partOf(item, 'name'));
  },
  widget: ({ market }) => widgetsOn(market.configuration.pages),
};

/** Everything a number can be split by. The steps to an order are numbers of their own. */
export const SPLITS: ReadonlySet<string> = new Set([
  ...Object.keys(FIXED),
  ...Object.keys(FROM_MARKET),
  'step',
]);

/** @param by such as `country` or `listing` */
export async function partsBy(
  by: string,
  metric: string,
  market: OpenMarket,
  audience: Audience,
): Promise<readonly Part[]> {
  if (Object.hasOwn(FIXED, by)) return FIXED[by];
  if (!Object.hasOwn(FROM_MARKET, by)) {
    throw new HttpError(400, "Numbers can't be split by this");
  }
  return FROM_MARKET[by]({ metric, market, audience });
}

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
export async function findPart(
  by: string,
  id: string,
  metric: string,
  market: OpenMarket,
  audience: Audience,
): Promise<{ part: Part; index: number; count: number } | undefined> {
  const parts = await partsBy(by, metric, market, audience);
  const index = parts.findIndex((part) => part.id === id);
  const count = parts.length;
  if (index >= 0) return { part: parts[index], index, count };
  if (by !== 'listing') return undefined;
  const { sellerId } = audience;
  const others = await market.data.all('listing', {
    filters: sellerId ? { sellerId } : {},
  });
  const other = others.find((item) => item.id === id);
  return other && { part: partOf(other, 'title'), index: count, count };
}

const partOf = (item: Item, field: string): Part => ({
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
function widgetsOn(pages: unknown): readonly Part[] {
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
