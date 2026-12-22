import { Item } from '../data/entity-access';
import { OpenMarket } from '../markets/open-market';

const HOW_MANY = 5;

const FIXED: Readonly<Record<string, readonly string[]>> = {
  country: ['Germany', 'Spain', 'Austria', 'Switzerland', 'Italy', 'France'],
  device: ['Phone', 'Desktop', 'Tablet'],
  source: ['Search engines', 'Direct', 'Newsletter', 'Social media', 'Ads'],
  place: [
    'Search results',
    'Start page',
    'Categories',
    'Collections',
    'Guides',
  ],
  step: ['Saw it', 'Opened it', 'Put it in the bag', 'Started to pay', 'Paid'],
};
const OTHERS = ['First', 'Second', 'Third', 'Fourth', 'Fifth'];

/** What people look for when a report is about it and nothing was found. */
const MISSED = 'missed-searches';

/**
 * What a number is split into. Countries and devices are the same everywhere;
 * listings, categories, sellers and what people search for come from the market.
 *
 * @param part such as `country` or `listing`
 */
export async function partNames(
  part: string,
  metric: string,
  market: OpenMarket | undefined,
): Promise<readonly string[]> {
  if (Object.hasOwn(FIXED, part)) return FIXED[part];
  const names = market ? await namesIn(market, part, metric) : [];
  return names.length ? [...new Set(names)].slice(0, HOW_MANY) : OTHERS;
}

async function namesIn(
  { data }: OpenMarket,
  part: string,
  metric: string,
): Promise<readonly string[]> {
  switch (part) {
    case 'listing':
      return titles(await data.all('listing', LIVE));
    case 'term':
      return metric === MISSED
        ? // Somebody saw these before, and looks for them in vain now.
          titles(await data.all('listing', GONE)).map(asSearch)
        : titles(await data.all('listing', LIVE)).map(asSearch);
    case 'category':
      return namesOf(
        await data.all('category', { filters: { status: 'visible' } }),
      );
    case 'seller':
      return namesOf(await data.all('seller', { sort: '-sales' }));
    default:
      return [];
  }
}

const LIVE = { sort: '-views', filters: { status: 'live' } };
const GONE = { sort: '-views', filters: { status: 'sold' } };

const titles = (items: readonly Item[]) =>
  items.map((item) => String(item['title']));
const namesOf = (items: readonly Item[]) =>
  items.map((item) => String(item['name']));

/** People type two words, and nobody bothers with capitals. */
const asSearch = (title: string) =>
  title
    .replace(/[,:].*/, '')
    .split(' ')
    .slice(0, 2)
    .join(' ')
    .toLowerCase();
