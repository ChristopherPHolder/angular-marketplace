import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { KindRepositoryFake } from '@marketplace/core/kinds/testing';
import { QuoteRepository } from '@marketplace/entities/quote/data-access';
import {
  Quote,
  QuoteDraft,
  QUOTE_KIND,
} from '@marketplace/entities/quote/model';
import { quoteMother } from './quote.mother';

/** Keeps quotes in memory. Tell it what there is with `set()`. */
@Service({ autoProvided: false })
export class QuoteRepositoryFake extends KindRepositoryFake<Quote, QuoteDraft> {
  readonly kind = QUOTE_KIND;
  protected readonly mother = quoteMother;
}

export function provideQuoteRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    QuoteRepositoryFake,
    { provide: QuoteRepository, useExisting: QuoteRepositoryFake },
  ]);
}
