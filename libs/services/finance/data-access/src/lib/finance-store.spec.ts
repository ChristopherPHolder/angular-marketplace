import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideListingRepositoryFake } from '@marketplace/entities/listing/testing';
import {
  QuoteRepositoryFake,
  provideQuoteRepositoryFake,
  quoteMother,
} from '@marketplace/entities/quote/testing';
import { FinanceStore } from './finance-store';

describe(FinanceStore, () => {
  it('sends what somebody earns to the bank, and keeps it out of the quote', async () => {
    const { store, api, quotes } = createStore();

    const quote = await store.apply(
      quoteMother.build({ title: 'Loan over 48 months', status: 'requested' }),
      { income: 3200 },
    );

    expect(quotes.getQuotes()).toMatchObject([
      { id: quote.id, title: 'Loan over 48 months' },
    ]);
    expect(JSON.stringify(quotes.getQuotes())).not.toContain('3200');
    expect(api.writes).toMatchObject([
      {
        method: 'POST',
        path: 'markets/wheels/requests',
        body: {
          kind: 'services/finance/finance-application',
          about: quote.id,
          answers: { income: 3200 },
        },
      },
    ]);
  });

  it('asks nobody when the quote could not be kept', async () => {
    const { store, api, quotes } = createStore();
    quotes.refuse(503);

    await expect(store.apply(quoteMother.build(), {})).rejects.toMatchObject({
      status: 503,
    });

    expect(api.writes).toEqual([]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideListingRepositoryFake(),
        provideQuoteRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(FinanceStore),
      api: TestBed.inject(ApiClientFake),
      quotes: TestBed.inject(QuoteRepositoryFake),
    };
  }
});
