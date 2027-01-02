import { Console, Effect, Layer, Redacted } from 'effect';
import { markets } from '@marketplace/server/markets';
import { KeptData } from '@marketplace/server/storage';
import {
  DEMO_PASSWORD,
  DEMO_PEOPLE,
} from '@marketplace/sources/demo/authentication';
import { bringsRecords } from '@marketplace/sources/demo/connection';
import type { Storage } from '@marketplace/toolkit/storage';
import { MarketplaceOptions, marketplace } from './create-server';
import type { Environment } from './environment';
import { checkSeeds } from './markets/check-seeds';
import {
  ChosenMarket,
  chooseMarkets,
  withOwnAccounts,
} from './markets/own-markets';
import { plannedSources } from './markets/planned-sources';
import type { PagesOptions } from './pages';

type Settings = Pick<
  Environment,
  | 'markets'
  | 'marketsFolder'
  | 'isDemo'
  | 'admin'
  | 'sessions'
  | 'authSecret'
  | 'isLively'
>;

/** The markets this server runs. A mistake in one of them stops it here. */
export const chosenMarkets = Effect.fnUntraced(function* (settings: Settings) {
  const chosen = yield* chooseMarkets({
    builtIn: markets,
    serve: settings.markets,
    folder: settings.marketsFolder,
  });
  yield* checkSeeds(chosen);
  return chosen;
});

export interface Surroundings
  extends Pick<MarketplaceOptions, 'pages' | 'isPacked'> {
  /** Where data is kept. */
  readonly storage: Storage;
  /**
   * The day everything made up happened shortly before. The day the server
   * starts, unless one that starts again and again says which it was.
   */
  readonly firstDay?: Date;
}

/** What the server is made of, the way its environment wants it. */
export const optionsFor = (
  { isDemo, admin, ...settings }: Settings,
  chosen: readonly ChosenMarket[],
  { storage, firstDay, ...surroundings }: Surroundings,
): MarketplaceOptions => {
  const chosenBy = new Map(
    chosen.map((one) => [one.configuration.market, one]),
  );
  const seedsOf = (market: string) => chosenBy.get(market)?.seeds;
  return {
    markets: isDemo ? chosen : withOwnAccounts(chosen),
    sourcesFor: plannedSources({
      storage,
      firstDay,
      seedsOf,
      signIn: {
        isOpen: isDemo,
        admin: admin && {
          email: admin.email,
          password: Redacted.value(admin.password),
        },
        // There is no e-mail yet: whoever runs the server can pass it on.
        sendCode: (email, code) => Console.log(`Code for ${email}: ${code}`),
      },
    }),
    personalOf: (market) => chosenBy.get(market)?.personal,
    marketsFolder: settings.marketsFolder,
    sessions: settings.sessions,
    authSecret: settings.authSecret,
    demoPeople: isDemo
      ? DEMO_PEOPLE.map((person) => ({ ...person, password: DEMO_PASSWORD }))
      : [],
    isLively: settings.isLively,
    hasRealPeople: (market) => {
      const seeds = seedsOf(market);
      return seeds !== undefined && bringsRecords(seeds);
    },
    ...surroundings,
  };
};

/**
 * Everything this server answers, the way its environment wants it. Whoever
 * runs it says how pages are drawn and where data is kept.
 */
export const marketplaceFor = (
  settings: Settings,
  pages: PagesOptions,
  { isPacked }: Pick<MarketplaceOptions, 'isPacked'> = {},
) =>
  Layer.unwrap(
    Effect.gen(function* () {
      const storage = yield* KeptData;
      const chosen = yield* chosenMarkets(settings);
      return marketplace(
        optionsFor(settings, chosen, { storage, pages, isPacked }),
      );
    }),
  );
