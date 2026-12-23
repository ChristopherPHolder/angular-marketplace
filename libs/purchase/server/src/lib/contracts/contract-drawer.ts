import type { Order } from '@marketplace/entities/order/model';
import { Addition, Signature } from '@marketplace/purchase/contracts/util';
import { AreaMarket } from '@marketplace/server/plugins';

/** What people did with a contract. The rest of it is in its order. */
export interface KeptContract {
  readonly additions: readonly Addition[];
  readonly signatures: readonly Signature[];
}

/**
 * Who signed what. In memory: a client keeps it where it has to stay for years.
 * An order that is here already was agreed on: its seller signed when they took
 * it, and its buyer before it went on.
 */
export class ContractDrawer {
  private readonly markets = new WeakMap<
    AreaMarket,
    Map<string, KeptContract>
  >();

  find(market: AreaMarket, order: Order): KeptContract {
    return (
      this.of(market).get(order.id) ?? {
        additions: [],
        signatures: signaturesOf(order),
      }
    );
  }

  keep(
    market: AreaMarket,
    orderId: string,
    { additions, signatures }: KeptContract,
  ): void {
    this.of(market).set(orderId, { additions, signatures });
  }

  private of(market: AreaMarket): Map<string, KeptContract> {
    const known = this.markets.get(market) ?? new Map<string, KeptContract>();
    this.markets.set(market, known);
    return known;
  }
}

function signaturesOf(order: Order): readonly Signature[] {
  const signed = { place: order.addressName, signedAt: order.placedAt };
  const seller = { side: 'seller', name: order.sellerName, ...signed } as const;
  return ['placed', 'cancelled'].includes(order.status)
    ? [seller]
    : [seller, { side: 'buyer', name: order.buyerName, ...signed }];
}
