import type { Listing } from '@marketplace/entities/listing/model';
import type { Quote } from '@marketplace/entities/quote/model';
import { AreaMarket } from '@marketplace/server/plugins';
import { Damage, kindOfThing } from '@marketplace/services/insurance/util';
import { HandedIn } from '@marketplace/services/paperwork/util';
import { writePlace } from '@marketplace/services/transport/util';
import { Choice } from './offer-makers';

/** What stands behind an offer, and what came of it. */
export interface ServiceFile {
  readonly choice: Choice;
  readonly damages: readonly Damage[];
  readonly handedIn: readonly HandedIn[];
}

/**
 * What providers know about the offers they made. In memory: a client asks the
 * systems of their providers instead.
 */
export class ServiceFiles {
  private readonly markets = new WeakMap<
    AreaMarket,
    Map<string, ServiceFile>
  >();

  open(market: AreaMarket, quoteId: string, choice: Choice): void {
    this.of(market).set(quoteId, { choice, damages: [], handedIn: [] });
  }

  /** Offers that were there before get what fits them. */
  async find(market: AreaMarket, quote: Quote): Promise<ServiceFile> {
    const known = this.of(market).get(quote.id);
    if (known) return known;
    const [listing] = quote.listingId
      ? await market.data.find('listing', [quote.listingId])
      : [];
    this.open(
      market,
      quote.id,
      probableChoice(quote, listing as unknown as Listing | undefined),
    );
    return this.find(market, quote);
  }

  change(
    market: AreaMarket,
    quoteId: string,
    changes: Partial<ServiceFile>,
  ): ServiceFile {
    const files = this.of(market);
    const file = files.get(quoteId);
    if (!file) throw new Error(`No file for ${quoteId}`);
    const changed = { ...file, ...changes };
    files.set(quoteId, changed);
    return changed;
  }

  private of(market: AreaMarket): Map<string, ServiceFile> {
    const known = this.markets.get(market);
    if (known) return known;
    const files = new Map<string, ServiceFile>();
    this.markets.set(market, files);
    return files;
  }
}

function probableChoice(quote: Quote, listing: Listing | undefined): Choice {
  const worth = listing?.price.amount ?? Math.round(quote.total.amount * 20);
  switch (quote.kind) {
    case 'insurance':
      return {
        cover: 'All-round',
        kind: kindOfThing(listing?.attributes ?? {}, worth),
        worth,
        claims: 0,
        excess: 150,
      };
    case 'transport': {
      const start = listing?.location;
      const coordinates = start?.coordinates ?? { latitude: 47, longitude: 9 };
      return {
        from: writePlace({
          label: start?.city ?? 'Where it is now',
          coordinates,
        }),
        to: writePlace({
          label: 'Your address',
          coordinates: {
            latitude: coordinates.latitude + 0.6,
            longitude: coordinates.longitude + 0.4,
          },
        }),
        kilograms: 400,
        canRoll: true,
        hasStairs: false,
        service: 'day',
        day: '',
      };
    }
    case 'paperwork':
      return { job: 'change-owner' };
    default:
      return {};
  }
}
