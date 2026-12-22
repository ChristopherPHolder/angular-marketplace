import { SearchSource } from '@marketplace/core/search/contract';
import { Item } from '../data/entity-access';
import { HttpError } from '../http/http-error';
import { OpenMarket } from '../markets/open-market';

/** What other systems change by themselves is found this many milliseconds later. */
const MAX_AGE = 60_000;

/** An index that is told what there is. */
interface FedIndex extends SearchSource {
  /** Replaces everything it knew. */
  feed(listings: readonly Item[]): void;
}

/**
 * The index of each market. One that belongs to the system with the listings
 * knows them already. Any other one gets them from us, from every source the
 * market has.
 */
export class SearchIndexes {
  private readonly fed = new WeakMap<
    OpenMarket,
    { readonly at: number; readonly first: Promise<void> }
  >();

  async of(market: OpenMarket): Promise<SearchSource> {
    const index = market.data.service<SearchSource>('search');
    if (!index) throw new HttpError(503, 'Search is not available right now');
    if (!canBeFed(index) || knowsItsListings(market)) return index;

    const fed = this.fed.get(market);
    if (!fed) {
      const first = this.feed(market, index);
      this.fed.set(market, { at: Date.now(), first });
      // The next search tries again.
      first.catch(() => this.forget(market));
      await first;
      return index;
    }
    // Whoever comes while it is being filled waits as well.
    await fed.first;
    if (Date.now() - fed.at > MAX_AGE) {
      this.fed.set(market, { ...fed, at: Date.now() });
      // Nobody waits for a system that may be slow today. Without an answer,
      // the index stays as it is.
      this.feed(market, index).catch(() => undefined);
    }
    return index;
  }

  /** The next search finds what somebody just changed. */
  forget(market: OpenMarket): void {
    this.fed.delete(market);
  }

  private async feed({ data }: OpenMarket, index: FedIndex): Promise<void> {
    index.feed(await data.all('listing'));
  }
}

const canBeFed = (index: SearchSource): index is FedIndex => 'feed' in index;

function knowsItsListings({ data }: OpenMarket): boolean {
  const [index] = data.sourcesFor('search');
  return data.sourcesFor('listing').every((source) => source === index);
}
