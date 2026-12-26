import { it } from '@effect/vitest';
import { Effect, Option } from 'effect';
import { HttpServerRequest, HttpServerResponse } from 'effect/http';
import { IpNetwork } from 'effect/net';
import { TrustedProxies, behindProxies } from './behind-proxies';

const LOCAL = [IpNetwork.fromStringUnsafe('10.0.0.0/8')];

describe(behindProxies, () => {
  it.effect.each<{ proxies: TrustedProxies; from: string; over?: string }>([
    { proxies: false, from: '10.0.0.1', over: undefined },
    { proxies: true, from: '6.6.6.6', over: 'https' },
    // Whoever is further away can write what they want.
    { proxies: 1, from: '10.0.0.2', over: 'https' },
    { proxies: 2, from: '198.51.100.7', over: 'https' },
    { proxies: LOCAL, from: '198.51.100.7', over: 'https' },
  ])('knows who asks with $proxies trusted', ({ proxies, from, over }) =>
    Effect.gen(function* () {
      const request = HttpServerRequest.fromWeb(
        new Request('http://localhost/', {
          headers: {
            'x-forwarded-for': '6.6.6.6, 198.51.100.7, 10.0.0.2',
            'x-forwarded-proto': 'https',
          },
        }),
      ).modify({ remoteAddress: Option.some('10.0.0.1') });
      const seen: unknown[] = [];

      yield* HttpServerRequest.HttpServerRequest.use(
        ({ remoteAddress, protocol }) =>
          Effect.sync(() => {
            seen.push(Option.getOrThrow(remoteAddress), protocol);
            return HttpServerResponse.empty();
          }),
      ).pipe(
        behindProxies(proxies),
        Effect.provideService(HttpServerRequest.HttpServerRequest, request),
      );

      expect(seen).toEqual([from, over]);
    }),
  );
});
