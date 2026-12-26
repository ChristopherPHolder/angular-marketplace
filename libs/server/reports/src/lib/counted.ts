import { Effect } from 'effect';
import { MarketData } from '@marketplace/server/open-market';
import { DayCount } from '@marketplace/server/tracking';
import { indexBy } from '@marketplace/toolkit/collections';
import { Happened } from './happened';
import { Recorded } from './recorded';
import { Part, nameOfPart, partOf, widgetsOn } from './report-parts';
import { Subject } from './subject';

/** What browsers tell us, by the numbers that come from it. */
const COUNTED: Readonly<Record<DayCount['metric'], true>> = {
  views: true,
  visitors: true,
  'bag-adds': true,
  favorites: true,
  shares: true,
  'widget-views': true,
  'widget-clicks': true,
};

const NEVER = '9999-12-31';

const DEVICES = { phone: 'phone', tablet: 'tablet', computer: 'desktop' };

/**
 * A number that was counted while people looked around, or nothing if nobody
 * counts it.
 *
 * @param by what it is split into
 */
export function countedAs(subject: Subject, by?: string): Recorded | undefined {
  const { metric, counted, hasRealPeople, market } = subject;
  if (!counted || !Object.hasOwn(COUNTED, metric)) return undefined;
  const whose = whoseIn(subject, by);
  const all = counted.filter(
    (one) =>
      one.metric === metric &&
      (metric !== 'visitors' || whose === scopeOf(one)),
  );
  return {
    folding: 'sum',
    ...(hasRealPeople && { since: firstDay(counted) }),
    happened: Effect.fnUntraced(function* ({ data }) {
      const listings = yield* partsNamed(data, 'listing', 'title', all);
      const sellers = yield* partsNamed(data, 'seller', 'name', all);
      const widgets = indexBy(
        widgetsOn((yield* market.configuration).pages),
        ({ id }) => id,
      );
      return all.flatMap((one): readonly Happened[] => {
        const { listing, seller, widget, from, device, day, count } = one;
        const placed = widgets.get(widget ?? '');
        // A browser can send any name.
        if (widget && !placed) return [];
        const source = nameOfPart('source', from);
        return [
          {
            id: [day, listing ?? widget, from, device].join(' '),
            day,
            value: count,
            seller: seller ? sellers(seller) : undefined,
            listings: listing ? [listings(listing)] : [],
            parts: {
              source,
              channel: source,
              device: nameOfPart('device', DEVICES[device]),
              ...(placed && { widget: placed }),
            },
          },
        ];
      });
    }),
  };
}

/** What each of them is called, or its id where it is gone. */
const partsNamed = Effect.fnUntraced(function* (
  data: MarketData,
  kind: 'listing' | 'seller',
  field: string,
  counted: readonly DayCount[],
) {
  const ids = new Set(counted.flatMap((one) => one[kind] ?? []));
  const found = indexBy(yield* data.find(kind, [...ids]), ({ id }) => id);
  return (id: string): Part => {
    const item = found.get(id);
    return item ? partOf(item, field) : { id, label: id };
  };
});

type Scope = 'market' | 'shop' | 'listing';

const scopeOf = ({ seller, listing }: DayCount): Scope =>
  listing ? 'listing' : seller ? 'shop' : 'market';

/** Who looks at three listings of a shop is one visitor of it, and of each of the three. */
function whoseIn({ audience, only }: Subject, by?: string): Scope {
  const about = [only?.by, by];
  if (about.includes('listing') || about.includes('category')) return 'listing';
  return audience.sellerId || about.includes('seller') ? 'shop' : 'market';
}

/** Before that nobody counted, which isn't the same as nobody came. */
const firstDay = (counted: readonly DayCount[]) =>
  counted.reduce((first, { day }) => (first < day ? first : day), NEVER);
