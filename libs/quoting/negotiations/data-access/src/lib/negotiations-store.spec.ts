import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideConversationRepositoryFake } from '@marketplace/entities/conversation/testing';
import {
  QuoteRepositoryFake,
  provideQuoteRepositoryFake,
  quoteMother,
} from '@marketplace/entities/quote/testing';
import { NegotiationsStore } from './negotiations-store';

describe(NegotiationsStore, () => {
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
      'send-a-counter-offer',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'quoting/negotiations/send-a-counter-offer',
          about: 'demo:7',
          answers: { note: 'Tuesday, please' },
        },
      },
    ]);
  });

  it('reads and keeps what belongs to a page', async () => {
    const { store, api } = createStore();
    const path =
      'markets/wheels/settings/quoting/negotiations/set-walk-away-terms';
    api.onGet(path, { name: 'Harbour' });

    const settings = TestBed.runInInjectionContext(() =>
      store.settings('set-walk-away-terms'),
    );
    await expect.poll(() => settings.value()).toEqual({ name: 'Harbour' });
    await store.keep('set-walk-away-terms', { name: 'Orchard' });

    expect(api.writes).toMatchObject([
      { method: 'PUT', path, body: { name: 'Orchard' } },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideQuoteRepositoryFake(),
        provideConversationRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(NegotiationsStore),
      api: TestBed.inject(ApiClientFake),
      quoteFake: TestBed.inject(QuoteRepositoryFake),
    };
  }
});
