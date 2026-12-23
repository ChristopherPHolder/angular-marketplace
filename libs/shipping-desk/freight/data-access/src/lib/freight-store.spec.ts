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
import { provideShipmentRepositoryFake } from '@marketplace/entities/shipment/testing';
import { FreightStore } from './freight-store';

describe(FreightStore, () => {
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
    ).toContainEqual({ value: 'declined', label: 'Decline', isFinal: true });
    expect(store.steps(quoteMother.build({ status: 'accepted' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, quoteFake } = createStore();
    const quote = quoteMother.build({ status: 'requested' });
    quoteFake.setQuotes([quote]);

    await expect(store.move(quote, 'declined')).resolves.toMatchObject({
      status: 'declined',
    });

    expect(quoteFake.getQuotes()).toMatchObject([{ status: 'declined' }]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'request-a-freight-quote',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'shipping-desk/freight/request-a-freight-quote',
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
        provideShipmentRepositoryFake(),
        provideQuoteRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(FreightStore),
      api: TestBed.inject(ApiClientFake),
      quoteFake: TestBed.inject(QuoteRepositoryFake),
    };
  }
});
