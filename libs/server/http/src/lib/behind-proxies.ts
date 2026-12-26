import { Effect, Option, Result } from 'effect';
import { HttpMiddleware, HttpServerRequest } from 'effect/http';
import { IpNetwork, NetAddress } from 'effect/net';

/**
 * Whose word to take for who is asking, and whether over https: everybody's or
 * nobody's, so many proxies in front of us, or those with these addresses.
 */
export type TrustedProxies = boolean | number | readonly IpNetwork.IpNetwork[];

/** @param hop how far away they are: 0 is whoever talks to us */
const isTrusted = (
  proxies: TrustedProxies,
  address: NetAddress.IpAddress,
  hop: number,
): boolean => {
  if (typeof proxies === 'boolean') return proxies;
  if (typeof proxies === 'number') return hop < proxies;
  return proxies.some((network) => IpNetwork.contains(network, address));
};

/** The closest proxy says how it was asked. Effect wants a word from each of them. */
const askedOver = (proxies: TrustedProxies) =>
  HttpMiddleware.make((answer) =>
    Effect.updateService(
      answer,
      HttpServerRequest.HttpServerRequest,
      (request) => {
        const peer = Option.getOrElse(request.peerAddress, () => '');
        const address = NetAddress.ipFromString(peer);
        const protocol = request.headers['x-forwarded-proto']
          ?.split(',')
          .at(-1)
          ?.trim();
        return Result.isSuccess(address) &&
          isTrusted(proxies, NetAddress.toCanonical(address.success), 0) &&
          (protocol === 'http' || protocol === 'https')
          ? request.modify({ protocol })
          : request;
      },
    ),
  );

/** Without it, everybody seems to come from the proxy, and nobody over https. */
export const behindProxies = (proxies: TrustedProxies) =>
  HttpMiddleware.make((answer) =>
    Effect.suspend(() => {
      // Asked about one after the other, from the closest one.
      let hop = 0;
      return answer.pipe(
        askedOver(proxies),
        HttpMiddleware.xForwardedHeaders({
          trustedProxies: (address) => isTrusted(proxies, address, hop++),
        }),
      );
    }),
  );
