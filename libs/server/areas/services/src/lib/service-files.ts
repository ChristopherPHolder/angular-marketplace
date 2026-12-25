import { Context, Effect, Layer } from 'effect';
import type { Listing } from '@marketplace/entities/listing/model';
import type { Quote } from '@marketplace/entities/quote/model';
import { AreaMarket, forEachMarket } from '@marketplace/server/plugins';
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
export class ServiceFiles extends Context.Service<
  ServiceFiles,
  {
    readonly open: (
      market: AreaMarket,
      quoteId: string,
      choice: Choice,
    ) => Effect.Effect<void>;
    /** Offers that were there before get what fits them. */
    readonly find: (
      market: AreaMarket,
      quote: Quote,
    ) => Effect.Effect<ServiceFile>;
    /** Looks and writes in one step, so nothing gets lost in between. */
    readonly change: (
      market: AreaMarket,
      quote: Quote,
      changes: (file: ServiceFile) => Partial<ServiceFile>,
    ) => Effect.Effect<ServiceFile>;
  }
>()('marketplace/server/areas/services/ServiceFiles') {
  static readonly layer = Layer.effect(
    ServiceFiles,
    Effect.gen(function* () {
      const filesIn = yield* forEachMarket(() =>
        Effect.sync(() => new Map<string, ServiceFile>()),
      );
      const find = Effect.fn('ServiceFiles.find')(function* (
        market: AreaMarket,
        quote: Quote,
      ) {
        const files = yield* filesIn(market);
        const known = files.get(quote.id);
        if (known) return known;
        const [listing] = quote.listingId
          ? yield* market.data.find('listing', [quote.listingId])
          : [];
        // Somebody else may have looked in the meantime.
        const file =
          files.get(quote.id) ??
          newFile(
            probableChoice(quote, listing as unknown as Listing | undefined),
          );
        files.set(quote.id, file);
        return file;
      });
      return ServiceFiles.of({
        find,
        open: (market, quoteId, choice) =>
          Effect.map(
            filesIn(market),
            (files) => void files.set(quoteId, newFile(choice)),
          ),
        change: Effect.fn('ServiceFiles.change')(
          function* (market, quote, changes) {
            const first = yield* find(market, quote);
            const files = yield* filesIn(market);
            const file = files.get(quote.id) ?? first;
            const changed = { ...file, ...changes(file) };
            files.set(quote.id, changed);
            return changed;
          },
        ),
      });
    }),
  );
}

const newFile = (choice: Choice): ServiceFile => ({
  choice,
  damages: [],
  handedIn: [],
});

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
