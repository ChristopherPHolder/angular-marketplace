import { ResourceRef, Service, inject } from '@angular/core';
import { ApiClient } from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ListingLoader } from '@marketplace/entities/listing/data-access';
import { Listing } from '@marketplace/entities/listing/model';
import { QuoteLoader } from '@marketplace/entities/quote/data-access';
import { Quote } from '@marketplace/entities/quote/model';
import { Household, LoanChoice } from '@marketplace/services/finance/util';
import { ServiceDesk } from '@marketplace/services/overview/data-access';

/** The loan somebody put together, and what is left of their month without it. */
export interface LoanApplication extends LoanChoice, Household {}

/** Loans people ask for, and what they are for. */
@Service()
export class FinanceStore {
  private readonly loans = inject(QuoteLoader);
  private readonly listings = inject(ListingLoader);
  private readonly desk = inject(ServiceDesk);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);

  loan(id: () => string | undefined): ResourceRef<Quote | undefined> {
    return this.loans.one(id);
  }

  listing(id: () => string | undefined): ResourceRef<Listing | undefined> {
    return this.listings.one(id);
  }

  /**
   * Asks a bank, which answers with an offer or a no. What people said about
   * themselves goes to the bank and stands nowhere else.
   */
  async apply(
    wish: LoanApplication,
    aboutThem: Readonly<Record<string, unknown>>,
    listingId?: string,
  ): Promise<Quote> {
    const quote = await this.desk.ask('loan', { ...wish }, listingId);
    await this.ask('finance-application', quote.id, aboutThem);
    return quote;
  }

  /** Asks the bank of a running loan whether more can be paid every month. */
  askToPayMore(loan: Quote, extra: number): Promise<unknown> {
    return this.ask('my-loan', loan.id, { extra });
  }

  private ask(
    what: string,
    about: string,
    answers: Readonly<Record<string, unknown>>,
  ): Promise<unknown> {
    const { market } = this.market.configuration();
    return this.api.post(`markets/${market}/requests`, {
      kind: `services/finance/${what}`,
      about,
      answers,
    });
  }
}
