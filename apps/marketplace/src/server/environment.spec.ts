// @vitest-environment node
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { NodeServices } from '@effect/platform-node';
import { it } from '@effect/vitest';
import { ConfigProvider, Duration, Effect } from 'effect';
import { onTestFinished } from 'vitest';
import { markets } from '@marketplace/server/markets';
import { environment } from './environment';
import {
  MarketChoice,
  chooseMarkets,
  withOwnAccounts,
} from './markets/own-markets';

const BOATS = {
  market: 'boats',
  name: 'Boats',
  description: 'Boats and what belongs to them.',
  language: 'en',
  currency: 'CHF',
  preset: 'magazine',
  like: 'solestead',
};
const CLOSED = {
  DEMO: 'false',
  ADMIN_EMAIL: 'boss@shop.example',
  ADMIN_PASSWORD: 'a long secret',
};

describe('environment', () => {
  const read = (env: Record<string, string>) =>
    environment.parse(ConfigProvider.fromEnv({ env }));

  it.effect('is an open demo that forgets, unless told otherwise', () =>
    Effect.gen(function* () {
      expect(yield* read({})).toMatchObject({
        port: 4000,
        logLevel: 'Warn',
        isDemo: true,
        isLively: true,
        dataFile: undefined,
        markets: undefined,
        admin: undefined,
        trustProxy: false,
      });
    }),
  );

  it.effect('closes the demo for whoever says who runs it', () =>
    Effect.gen(function* () {
      const env = yield* read({
        ...CLOSED,
        SESSION_HOURS: '2',
        MARKETS: 'boats, solestead',
        MARKETS_DIR: 'markets',
      });

      expect(env.admin?.email).toBe('boss@shop.example');
      expect(env.sessions.length).toEqual(Duration.hours(2));
      expect(env.markets).toEqual(['boats', 'solestead']);
      expect(env.marketsFolder).toBe('markets');
      // Made-up people have no place among real ones.
      expect(env.isLively).toBe(false);
    }),
  );

  it.effect.each([
    { says: 'true', trusts: true },
    { says: '1', trusts: 1 },
    { says: '10.0.0.0/8, ::1', trusts: { length: 2 } },
  ])('trusts proxies: $says', ({ says, trusts }) =>
    Effect.gen(function* () {
      const { trustProxy } = yield* read({ TRUST_PROXY: says });
      if (typeof trusts === 'object') expect(trustProxy).toMatchObject(trusts);
      else expect(trustProxy).toBe(trusts);
    }),
  );

  it.effect.each([
    { says: 'server', does: [true, false, false] },
    { says: 'server, streaming, cache', does: [true, true, true] },
    { says: 'browser', does: [false, false, false] },
  ])('does with a page what it is told: $says', ({ says, does }) =>
    Effect.gen(function* () {
      const { rendering } = yield* read({ RENDERING: says });
      const [server, streaming, cache] = does;
      expect(rendering).toEqual({ server, streaming, cache });
    }),
  );

  it.effect.each<{ variables: Record<string, string>; says: string }>([
    { variables: { DEMO: 'false' }, says: 'ADMIN_EMAIL' },
    { variables: { ...CLOSED, ADMIN_PASSWORD: 'short' }, says: 'at least 10' },
    { variables: { PORT: 'four' }, says: 'PORT' },
    { variables: { DEMO: 'no' }, says: 'DEMO' },
    { variables: { SESSION_HOURS: '-1' }, says: 'SESSION_HOURS' },
    { variables: { TRUST_PROXY: 'my-proxy' }, says: 'TRUST_PROXY' },
    { variables: { RENDERING: 'server, fast' }, says: 'RENDERING' },
    { variables: { RENDERING: 'browser, server' }, says: 'RENDERING' },
  ])('refuses $variables', ({ variables, says }) =>
    Effect.gen(function* () {
      const { message } = yield* Effect.flip(read(variables));
      expect(message).toContain(says);
    }),
  );
});

describe(chooseMarkets, () => {
  const folderWith = (file: object) => {
    const folder = mkdtempSync(join(tmpdir(), 'markets-'));
    onTestFinished(() => rmSync(folder, { recursive: true }));
    writeFileSync(join(folder, 'own.json'), JSON.stringify(file));
    return folder;
  };
  const choose = (choice: Omit<MarketChoice, 'builtIn'>) =>
    chooseMarkets({ builtIn: markets, ...choice }).pipe(
      Effect.provide(NodeServices.layer),
    );

  it.effect('serves a market from a file alone, like one of the demo', () =>
    Effect.gen(function* () {
      const chosen = yield* choose({
        folder: folderWith(BOATS),
        serve: ['boats'],
      });

      expect(chosen).toHaveLength(1);
      expect(chosen[0].configuration).toMatchObject({
        market: 'boats',
        currency: 'CHF',
      });
      expect(chosen[0].configuration.modules?.length).toBeGreaterThan(0);
    }),
  );

  it.effect.each([
    { wrong: { market: 'Boats' }, says: 'market' },
    { wrong: { market: 'solestead' }, says: 'solestead' },
    { wrong: { currency: 'francs' }, says: 'currency' },
    { wrong: { preset: 'a shed' }, says: 'a shed' },
    { wrong: { like: 'moon' }, says: 'moon' },
  ])('says what is wrong with $wrong', ({ wrong, says }) =>
    Effect.gen(function* () {
      const folder = folderWith({ ...BOATS, ...wrong });

      const { message } = yield* Effect.flip(choose({ folder }));

      expect(message).toContain('own.json');
      expect(message).toContain(says);
    }),
  );

  it.effect('refuses to serve what does not exist', () =>
    Effect.gen(function* () {
      const { message } = yield* Effect.flip(choose({ serve: ['moon'] }));
      expect(message).toContain('moon');
    }),
  );
});

describe(withOwnAccounts, () => {
  it('leaves every market to our own accounts', () => {
    const own = withOwnAccounts(markets);

    expect(own.filter(({ sources }) => sources?.['authentication'])).toEqual(
      [],
    );
  });
});
