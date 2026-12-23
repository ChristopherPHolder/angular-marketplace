import {
  ResourceRef,
  Service,
  inject,
  resource,
  untracked,
} from '@angular/core';
import {
  ListRequest,
  Page,
  SharedLoads,
  toQueryParams,
} from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import type { AuctionSale } from '@marketplace/entities/auction-sale/model';
import { AuctionSaleRepository } from './auction-sale-repository';

/**
 * Loads auctions for a page and follows what is asked for. Call it where
 * `inject()` works. What the server loaded is sent along, under an id that says
 * what it holds, so the functions have to know their answer at construction.
 */
@Service()
export class AuctionSaleLoader {
  private readonly repository = inject(AuctionSaleRepository);
  private readonly market = inject(MarketStore);
  private readonly shared = inject(SharedLoads);

  /** One, loaded once for everybody who shows it. Nothing while there is no id. */
  one(id: () => string | undefined): ResourceRef<AuctionSale | undefined> {
    return this.shared.follow(() => {
      const one = id();
      return one === undefined
        ? undefined
        : { id: this.idFor(one), loader: () => this.repository.get(one) };
    });
  }

  /** These ones, in this order. */
  many(
    ids: () => readonly string[],
  ): ResourceRef<readonly AuctionSale[] | undefined> {
    return resource({
      id: this.idFor(`ids:${untracked(ids).join()}`),
      params: ids,
      loader: ({ params }) => this.repository.find(params),
    });
  }

  /** One page of them, the way the request describes. Nothing is loaded while there is none. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<AuctionSale> | undefined> {
    const first = untracked(request);
    return resource({
      id: this.idFor(
        first ? `list:${JSON.stringify(toQueryParams(first))}` : 'no list',
      ),
      params: request,
      loader: ({ params }) => this.repository.list(params),
    });
  }

  private idFor(what: string): string {
    return `auction-sale:${untracked(this.market.configuration).market}:${what}`;
  }
}
