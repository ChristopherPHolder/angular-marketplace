import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideListingRepositoryFake } from '@marketplace/entities/listing/testing';
import {
  provideQuoteRepositoryFake,
  quoteMother,
} from '@marketplace/entities/quote/testing';
import { FinanceStore } from './finance-store';

describe(FinanceStore, () => {
  it('sends what somebody said about themselves to the bank only', async () => {
    const { store, api } = createStore();
    api.onPost(
      'markets/wheels/areas/services/offers/loan',
      quoteMother.build({ id: 'demo:9' }),
    );

    await store.apply(WISH, { work: 'job' }, 'demo:7');

    expect(api.writes).toMatchObject([
      { body: { choice: WISH, listingId: 'demo:7' } },
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'services/finance/finance-application',
          about: 'demo:9',
          answers: { work: 'job' },
        },
      },
    ]);
    expect(JSON.stringify(api.writes[0])).not.toContain('job');
  });

  it('sends nothing more when nobody lends the money', async () => {
    const { store, api } = createStore();
    api.fail('POST', 'markets/wheels/areas/services/offers/loan', 422);

    await expect(store.apply(WISH, {})).rejects.toMatchObject({ status: 422 });

    expect(api.writes).toHaveLength(1);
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
    };
  }
});

const WISH = {
  price: 12_000,
  down: 2000,
  months: 48,
  lender: '',
  way: 'equal',
  extra: 0,
  income: 3200,
  costs: 1600,
  loans: 0,
} as const;
