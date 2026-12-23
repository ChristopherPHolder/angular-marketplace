import {
  ResourceRef,
  Service,
  inject,
  resource,
  untracked,
} from '@angular/core';
import { ApiClient, Page } from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { OrderLoader } from '@marketplace/entities/order/data-access';
import { Order } from '@marketplace/entities/order/model';
import { MyContract, Signature } from '@marketplace/purchase/contracts/util';

/** What two people put in writing. Our server writes it, from their order. */
@Service()
export class ContractsStore {
  private readonly orders = inject(OrderLoader);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);

  contract(
    orderId: () => string | undefined,
  ): ResourceRef<MyContract | undefined> {
    return resource({
      id: `purchase:${untracked(this.market.configuration).market}:contract:${untracked(orderId)}`,
      params: orderId,
      loader: ({ params }) => this.api.get<MyContract>(this.pathTo(params)),
    });
  }

  /** What somebody bought last, for whoever doesn’t know which order it is about. */
  newest(
    isWanted: () => boolean = () => true,
  ): ResourceRef<Page<Order> | undefined> {
    return this.orders.list(() =>
      isWanted()
        ? { side: 'buying', sort: '-placedAt', pageSize: 1 }
        : undefined,
    );
  }

  sign(
    orderId: string,
    signature: Pick<Signature, 'name' | 'place' | 'picture'>,
  ): Promise<MyContract> {
    return this.api.post(this.pathTo(orderId, 'signatures'), signature);
  }

  /** Both sign again afterwards. */
  add(orderId: string, text: string): Promise<MyContract> {
    return this.api.post(this.pathTo(orderId, 'additions'), { text });
  }

  private pathTo(orderId: string, ...rest: readonly string[]): string {
    const { market } = this.market.configuration();
    return [
      'markets',
      market,
      'areas/purchase/contracts',
      orderId,
      ...rest,
    ].join('/');
  }
}
