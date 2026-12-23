import { problemsWithListing } from '@marketplace/core/selling/util';
import type { Listing } from '@marketplace/entities/listing/model';
import { HttpError } from '@marketplace/server/http';
import { Item, OpenMarket } from '@marketplace/server/open-market';

/** Others see it, or are about to. A draft can be as unfinished as somebody likes. */
const SHOWN: readonly unknown[] = ['live', 'review'];
/** What the rules are about. Fixing a typo must work, whatever was allowed before. */
const CHECKED = ['categoryId', 'saleMode', 'price', 'pictures', 'status'];

/** Refuses a listing the market doesn't take, and says why. */
export async function checkSelling(
  { configuration, data }: OpenMarket,
  changes: Readonly<Record<string, unknown>>,
  before?: Item,
): Promise<void> {
  const { selling } = configuration;
  const next = { ...before, ...changes } as Partial<Listing>;
  if (!selling || !SHOWN.includes(next.status)) return;
  if (!CHECKED.some((name) => !isSame(changes[name], before?.[name]))) return;
  const type = await data.catalogNameOf(next.categoryId);
  const [problem] = problemsWithListing(selling, { ...next, type });
  if (problem) {
    const { text, limit = '' } = problem;
    throw new HttpError(422, text.replace('{limit}', String(limit)));
  }
  const most = selling.limits?.mostListings;
  if (!most || SHOWN.includes(before?.['status'])) return;
  const others = await data.all('listing', {
    filters: { sellerId: String(next.sellerId) },
  });
  if (others.filter((one) => SHOWN.includes(one['status'])).length >= most)
    throw new HttpError(422, `At most ${most} listings at the same time`);
}

/** What isn't in a change stays as it was. */
const isSame = (now: unknown, before: unknown) =>
  now === undefined || JSON.stringify(now) === JSON.stringify(before);
