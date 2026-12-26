import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Quote } from '@marketplace/entities/quote/model';
import { QuoteRepository } from './quote-repository';

/** Loads quotes for a page, and follows what is asked for. */
@Service()
export class QuoteLoader extends KindLoader<Quote> {
  protected readonly repository = inject(QuoteRepository);
}
