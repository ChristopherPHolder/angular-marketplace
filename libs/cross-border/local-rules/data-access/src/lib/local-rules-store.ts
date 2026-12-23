import { ResourceRef, Service, inject } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { MarketLoader } from '@marketplace/entities/market/data-access';
import { Market } from '@marketplace/entities/market/model';
import { PolicyLoader } from '@marketplace/entities/policy/data-access';
import { Policy } from '@marketplace/entities/policy/model';

/** Finds what the local rules of a page show. */
@Service()
export class LocalRulesStore {
  private readonly policiesLoader = inject(PolicyLoader);
  private readonly marketsLoader = inject(MarketLoader);

  policies(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Policy> | undefined> {
    return this.policiesLoader.list(request);
  }

  policy(id: () => string | undefined): ResourceRef<Policy | undefined> {
    return this.policiesLoader.one(id);
  }

  markets(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Market> | undefined> {
    return this.marketsLoader.list(request);
  }

  tradingPlace(id: () => string | undefined): ResourceRef<Market | undefined> {
    return this.marketsLoader.one(id);
  }
}
