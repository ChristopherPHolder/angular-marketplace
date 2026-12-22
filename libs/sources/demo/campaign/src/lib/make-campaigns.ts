import type { DemoMarket } from '@marketplace/sources/demo/connection';
import { type Chance } from '@marketplace/sources/made-up/world';
import type { Campaign } from '@marketplace/entities/campaign/model';

/** Without what is worked out each time: names that follow from the rest. */
export type CampaignRecord = Omit<Campaign, 'advertiserName' | 'promotionName'>;

const NAMES = ['Spring', 'Clear out', 'New arrivals', 'Weekend', 'Last chance'];

/** Campaigns on the first day, the same ones every time the server starts. */
export function makeCampaigns(
  demo: DemoMarket,
  chance: Chance,
): readonly CampaignRecord[] {
  return count(60, (number) => {
    const seller = demo.world.sellers[number % 3 ? 0 : number - 1];
    const own = demo.world.listings.filter(
      ({ sellerId }) => sellerId === seller.id,
    );
    const listings = chance.some(own.length ? own : demo.world.listings, 3);
    const status = chance.weighted({
      running: 6,
      paused: 2,
      ended: 4,
      review: 1,
      draft: 1,
      rejected: 1,
    });
    const hasRun = ['running', 'paused', 'ended'].includes(status);
    const budget = chance.between(2, 60) * 50;
    const impressions = hasRun ? Math.round(chance.mostlyLow(800, 90_000)) : 0;
    const clicks = Math.round(impressions * (0.008 + chance.next() * 0.03));
    return {
      id: `demo:${number}`,
      name: `${chance.pick(NAMES)}: ${listings[0].title}`,
      status,
      advertiserId: seller.id,
      goal: chance.pick(['views', 'sales', 'messages', 'awareness'] as const),
      placement: chance.pick([
        'search-results',
        'home',
        'listing-page',
        'email',
      ] as const),
      listingIds: listings.map(({ id }) => id),
      promotionId: chance.happens(0.2)
        ? `demo:${chance.between(1, 60)}`
        : undefined,
      picture: listings[0].pictures[0],
      audience: chance.pick([
        'Everybody',
        'People nearby',
        'Who looked at it before',
        'New members',
      ]),
      budget: demo.money(budget),
      spent: demo.money(
        hasRun ? (status === 'ended' ? budget : budget * chance.next()) : 0,
      ),
      impressions,
      clicks,
      sales: Math.round(clicks * 0.04),
      startsAt: demo.at(
        hasRun ? -chance.between(15, 60) : chance.between(1, 10),
      ),
      endsAt: demo.at(
        status === 'ended' ? -chance.between(1, 14) : chance.between(11, 60),
      ),
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
