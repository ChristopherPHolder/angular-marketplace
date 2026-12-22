import {
  ResourceRef,
  Service,
  inject,
  resource,
  untracked,
} from '@angular/core';
import { ListRequest, Page, toQueryParams } from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import type { Seller } from '@marketplace/entities/seller/model';
import { SellerRepository } from './seller-repository';

/**
 * Loads sellers for a page and follows what is asked for. Call it where
 * `inject()` works. What the server loaded is sent along, under an id that says
 * what it holds, so the functions have to know their answer at construction.
 */
@Service()
export class SellerLoader {
  private readonly repository = inject(SellerRepository);
  private readonly market = inject(MarketStore);

  /** One. Nothing is loaded while there is no id. */
  one(id: () => string | undefined): ResourceRef<Seller | undefined> {
    return resource({
      id: this.idFor(untracked(id) ?? 'none'),
      params: id,
      loader: ({ params }) => this.repository.get(params),
    });
  }

  /** These ones, in this order. */
  many(
    ids: () => readonly string[],
  ): ResourceRef<readonly Seller[] | undefined> {
    return resource({
      id: this.idFor(`ids:${untracked(ids).join()}`),
      params: ids,
      loader: ({ params }) => this.repository.find(params),
    });
  }

  /** One page of them, the way the request describes. Nothing is loaded while there is none. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Seller> | undefined> {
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
    return `seller:${untracked(this.market.configuration).market}:${what}`;
  }
}
