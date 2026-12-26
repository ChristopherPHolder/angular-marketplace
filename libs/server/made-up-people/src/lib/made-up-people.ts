import { Effect, FiberSet, Layer, Schedule } from 'effect';
import {
  Markets,
  type EntityChange,
  onEntityChanges,
} from '@marketplace/server/open-market';
import { makeCustomers } from './customers';
import { noticeWhoLooks } from './notice-who-looks';
import { makeOthersLooking } from './others-looking';
import { makePeopleAtHome } from './people-at-home';
import { type StageOptions, logged, makeStage } from './stage';

/** How often they look whether somebody is there. */
const EVERY = '10 seconds';

export interface MadeUpPeopleOptions extends StageOptions {
  /** Markets with real people in them: nobody may speak or act for those. */
  readonly staysOutOf?: (market: string) => boolean;
}

/**
 * The rest of the market, for a demo where one person tries everything: others
 * bid, buy and make offers, and whoever is written to answers. They do it the
 * way a visitor would, so everything behind it is real. Without somebody who
 * looks, nothing happens, and once the server stops they go home.
 */
export const madeUpPeople = ({
  staysOutOf = () => false,
  ...options
}: MadeUpPeopleOptions) =>
  Layer.unwrap(
    Effect.gen(function* () {
      const markets = yield* Markets;
      const stage = yield* makeStage(options);
      const others = makeOthersLooking(stage);
      const atHome = makePeopleAtHome(stage);
      const customers = makeCustomers(stage);
      /** Goes on after the request that led to it, and knows nothing of it. */
      const inTheBackground = yield* FiberSet.makeRuntime();

      const lookAround = Effect.gen(function* () {
        for (const market of yield* markets.all) {
          const { name } = market;
          if (staysOutOf(name) || !(yield* stage.hub.isAnybodyIn(name)))
            continue;
          yield* logged('visiting a seller', customers.visit(market));
          const { modules } = yield* market.configuration;
          if (modules.includes('purchase/auctions')) {
            yield* logged('bidding somewhere', others.bidSomewhere(market));
          }
        }
      });
      yield* lookAround.pipe(
        Effect.schedule(Schedule.spaced(EVERY)),
        Effect.forkScoped,
      );

      /** Somebody opened this listing. */
      const seen = Effect.fnUntraced(function* (
        name: string,
        listingId: string,
      ) {
        if (staysOutOf(name)) return;
        const market = yield* markets.find(name);
        if (market) yield* others.seen(market, listingId);
      });

      return Layer.mergeAll(
        noticeWhoLooks((name, listingId) =>
          Effect.sync(
            () =>
              void inTheBackground(
                logged('looking too', seen(name, listingId)),
              ),
          ),
        ),
        onEntityChanges((change: EntityChange) => {
          // What they did themselves is no news to them.
          if (stage.didIt(change)) return Effect.void;
          const { kind, market, item, before } = change;
          if (staysOutOf(market.name)) return Effect.void;
          if (kind === 'conversation') return atHome.hearMessage(change);
          if (kind === 'offer') return atHome.hearOffer(change);
          return kind === 'bid' && !before
            ? others.bidAgainst(market, String(item['listingId']))
            : Effect.void;
        }),
      );
    }),
  );
