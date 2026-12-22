import {
  ResourceRef,
  Service,
  inject,
  resource,
  untracked,
} from '@angular/core';
import { ListRequest, Page, toQueryParams } from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import type { Collection } from '@marketplace/entities/collection/model';
import { CollectionRepository } from './collection-repository';

/**
 * Loads collections for a page and follows what is asked for. Call it where
 * `inject()` works. What the server loaded is sent along, under an id that says
 * what it holds, so the functions have to know their answer at construction.
 */
@Service()
export class CollectionLoader {
  private readonly repository = inject(CollectionRepository);
  private readonly market = inject(MarketStore);

  /** One. Nothing is loaded while there is no id. */
  one(id: () => string | undefined): ResourceRef<Collection | undefined> {
    return resource({
      id: this.idFor(untracked(id) ?? 'none'),
      params: id,
      loader: ({ params }) => this.repository.get(params),
    });
  }

  /** These ones, in this order. */
  many(
    ids: () => readonly string[],
  ): ResourceRef<readonly Collection[] | undefined> {
    return resource({
      id: this.idFor(`ids:${untracked(ids).join()}`),
      params: ids,
      loader: ({ params }) => this.repository.find(params),
    });
  }

  /** One page of them, the way the request describes. */
  list(
    request: () => ListRequest = () => ({}),
  ): ResourceRef<Page<Collection> | undefined> {
    return resource({
      id: this.idFor(
        `list:${JSON.stringify(toQueryParams(untracked(request)))}`,
      ),
      params: request,
      loader: ({ params }) => this.repository.list(params),
    });
  }

  private idFor(what: string): string {
    return `collection:${untracked(this.market.configuration).market}:${what}`;
  }
}
