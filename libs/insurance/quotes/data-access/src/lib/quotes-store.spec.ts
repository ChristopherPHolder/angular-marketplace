import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideCoverRepositoryFake } from '@marketplace/entities/cover/testing';
import {
  QuoteRepositoryFake,
  provideQuoteRepositoryFake,
  quoteMother,
} from '@marketplace/entities/quote/testing';
import { QuotesStore } from './quotes-store';

describe(QuotesStore, () => {
  it('lists what is there, and nothing while there is no request', async () => {
    const { store, quoteFake } = createStore();
    quoteFake.setQuotes(quoteMother.list(3));

    const page = TestBed.runInInjectionContext(() =>
      store.quotes(() => ({ pageSize: 2 })),
    );
    const nothing = TestBed.runInInjectionContext(() =>
      store.quotes(() => undefined),
    );

    await expect.poll(() => page.value()?.items.length).toBe(2);
    expect(nothing.value()).toBeUndefined();
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideQuoteRepositoryFake(),
        provideCoverRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(QuotesStore),
      quoteFake: TestBed.inject(QuoteRepositoryFake),
    };
  }
});
