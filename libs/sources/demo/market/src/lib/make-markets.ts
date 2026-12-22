import type { DemoMarket } from '@marketplace/sources/demo/connection';
import { type Chance, drawLogo } from '@marketplace/sources/made-up/world';
import type { Market } from '@marketplace/entities/market/model';

/** Without what is worked out each time: names that follow from the rest. */
export type MarketRecord = Omit<Market, 'clientName'>;

const CLAIMS = [
  'Good things from people nearby.',
  'Everything has a second life.',
  'Found today, yours tomorrow.',
];
const MODULES = [
  'purchase/bag',
  'purchase/offers',
  'purchase/auctions',
  'listing/reviews',
  'listing/questions',
  'search/map-search',
  'discovery/guides',
  'selling/editor',
];

/** Markets on the first day, the same ones every time the server starts. */
export function makeMarkets(
  demo: DemoMarket,
  chance: Chance,
): readonly MarketRecord[] {
  const { language, currency, modules } = demo.configuration;
  return demo.world.markets.map(({ id, name }, index) => {
    const status = index
      ? chance.weighted({ live: 8, draft: 2, maintenance: 1, closed: 1 })
      : 'live';
    const slug = name.toLowerCase().replace(/[^a-z\d]+/g, '-');
    return {
      id,
      name,
      status,
      clientId: demo.world.clients[index % 6].id,
      address: `${slug}.invalid`,
      logo: drawLogo(name, (index * 83) % 360),
      claim: chance.pick(CLAIMS),
      country: chance.pick(['AT', 'DE', 'ES', 'CH', 'IT']),
      // The first one is where you are.
      language: index ? chance.pick(['en', 'de', 'es']) : language,
      currency: index ? chance.pick(['EUR', 'CHF']) : currency,
      blueprint: chance.pick(['Goods', 'Homes', 'Rentals']),
      modules: index ? chance.some(MODULES, 5) : modules,
      listings: index
        ? Math.round(chance.mostlyLow(40, 90_000))
        : demo.world.listings.length,
      version: chance.between(1, 60),
      publishedAt:
        status === 'draft' ? undefined : demo.at(-chance.mostlyLow(0, 90)),
    };
  });
}
