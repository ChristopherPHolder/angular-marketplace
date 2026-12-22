import { ResourceRef, Service, inject } from '@angular/core';
import { ApiClient } from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ListingLoader } from '@marketplace/entities/listing/data-access';
import { Listing } from '@marketplace/entities/listing/model';
import {
  QuoteLoader,
  QuoteRepository,
} from '@marketplace/entities/quote/data-access';
import { Quote, QuoteDraft } from '@marketplace/entities/quote/model';

/** Loans people ask for, and what they are for. */
@Service()
export class FinanceStore {
  private readonly loans = inject(QuoteLoader);
  private readonly listings = inject(ListingLoader);
  private readonly quotes = inject(QuoteRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);

  loan(id: () => string | undefined): ResourceRef<Quote | undefined> {
    return this.loans.one(id);
  }

  listing(id: () => string | undefined): ResourceRef<Listing | undefined> {
    return this.listings.one(id);
  }

  /**
   * Asks a bank. The loan becomes a quote, which its customer follows. What
   * they said about themselves goes to the bank and stands nowhere else.
   */
  async apply(
    draft: QuoteDraft,
    aboutThem: Readonly<Record<string, unknown>>,
  ): Promise<Quote> {
    const quote = await this.quotes.create(draft);
    await this.api.post(
      `markets/${this.market.configuration().market}/requests`,
      {
        kind: 'services/finance/finance-application',
        about: quote.id,
        answers: aboutThem,
      },
    );
    return quote;
  }
}
