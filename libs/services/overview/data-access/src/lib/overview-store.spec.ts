import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  provideSignedInUser,
  userMother,
} from '@marketplace/core/session/testing';
import { provideBookingRepositoryFake } from '@marketplace/entities/booking/testing';
import { provideListingRepositoryFake } from '@marketplace/entities/listing/testing';
import {
  QuoteRepositoryFake,
  provideQuoteRepositoryFake,
  quoteMother,
} from '@marketplace/entities/quote/testing';
import { OverviewStore } from './overview-store';

describe(OverviewStore, () => {
  it('shows only their own, also to people who see everybody’s', async () => {
    const { store, quotes } = createStore();
    quotes.setQuotes([
      quoteMother.build({ id: 'demo:1', customerId: 'demo:ada' }),
      quoteMother.build({ id: 'demo:2', customerId: 'demo:milo' }),
    ]);

    const offers = TestBed.runInInjectionContext(() => store.offers());

    await expect
      .poll(() => offers.value()?.items.map(({ id }) => id))
      .toEqual(['demo:1']);
  });

  it('tells whoever made the offer why the answer is no', async () => {
    const { store, quotes, api } = createStore();
    const offer = quoteMother.build({ id: 'demo:1', status: 'offered' });
    quotes.setQuotes([offer]);

    await store.decline(offer, 'Too expensive');

    expect(quotes.getQuotes()).toMatchObject([{ status: 'declined' }]);
    expect(api.writes).toMatchObject([
      { body: { about: 'demo:1', answers: { why: 'Too expensive' } } },
    ]);
  });

  it('loads the list again after an answer', async () => {
    const { store, quotes } = createStore();
    const offer = quoteMother.build({
      customerId: 'demo:ada',
      status: 'offered',
    });
    quotes.setQuotes([offer]);
    const offers = TestBed.runInInjectionContext(() => store.offers());
    await expect.poll(() => offers.value()?.total).toBe(1);

    await store.accept(offer);

    await expect
      .poll(() => offers.value()?.items.map(({ status }) => status))
      .toEqual(['accepted']);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideSignedInUser(userMother.buyer({ id: 'demo:ada' })),
        provideApiClientFake(),
        provideBookingRepositoryFake(),
        provideListingRepositoryFake(),
        provideQuoteRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(OverviewStore),
      quotes: TestBed.inject(QuoteRepositoryFake),
      api: TestBed.inject(ApiClientFake),
    };
  }
});
