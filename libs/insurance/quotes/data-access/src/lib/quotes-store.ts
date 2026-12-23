import { ResourceRef, Service, inject } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { CoverLoader } from '@marketplace/entities/cover/data-access';
import { Cover } from '@marketplace/entities/cover/model';
import { QuoteLoader } from '@marketplace/entities/quote/data-access';
import { Quote } from '@marketplace/entities/quote/model';

/** Finds what the quotes of a page show. */
@Service()
export class QuotesStore {
  private readonly quotesLoader = inject(QuoteLoader);
  private readonly coversLoader = inject(CoverLoader);

  quotes(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Quote> | undefined> {
    return this.quotesLoader.list(request);
  }

  quote(id: () => string | undefined): ResourceRef<Quote | undefined> {
    return this.quotesLoader.one(id);
  }

  covers(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Cover> | undefined> {
    return this.coversLoader.list(request);
  }

  cover(id: () => string | undefined): ResourceRef<Cover | undefined> {
    return this.coversLoader.one(id);
  }
}
