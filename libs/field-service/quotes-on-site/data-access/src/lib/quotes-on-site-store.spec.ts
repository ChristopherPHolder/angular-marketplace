import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  QuoteRepositoryFake,
  provideQuoteRepositoryFake,
  quoteMother,
} from '@marketplace/entities/quote/testing';
import { provideTaskRepositoryFake } from '@marketplace/entities/task/testing';
import { QuotesOnSiteStore } from './quotes-on-site-store';

describe(QuotesOnSiteStore, () => {
  it('lists again after something was removed', async () => {
    const { store, quoteFake } = createStore();
    quoteFake.setQuotes(quoteMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(
      store.steps(quoteMother.build({ status: 'requested' })),
    ).toContainEqual({ value: 'offered', label: 'Offer it' });
    expect(store.steps(quoteMother.build({ status: 'accepted' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, quoteFake } = createStore();
    const quote = quoteMother.build({ status: 'requested' });
    quoteFake.setQuotes([quote]);

    await expect(store.move(quote, 'offered')).resolves.toMatchObject({
      status: 'offered',
    });

    expect(quoteFake.getQuotes()).toMatchObject([{ status: 'offered' }]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'collect-a-signature',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'field-service/quotes-on-site/collect-a-signature',
          about: 'demo:7',
          answers: { note: 'Tuesday, please' },
        },
      },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideQuoteRepositoryFake(),
        provideTaskRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(QuotesOnSiteStore),
      api: TestBed.inject(ApiClientFake),
      quoteFake: TestBed.inject(QuoteRepositoryFake),
    };
  }
});
