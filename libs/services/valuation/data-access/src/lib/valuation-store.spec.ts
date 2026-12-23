import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  ListingRepositoryFake,
  listingMother,
  provideListingRepositoryFake,
} from '@marketplace/entities/listing/testing';
import { provideQuoteRepositoryFake } from '@marketplace/entities/quote/testing';
import { valuationStart } from './valuation-start';
import { ValuationStore } from './valuation-store';

const MINE = listingMother.build({ id: 'demo:1', categoryId: 'demo:3' });

describe(ValuationStore, () => {
  it('compares with the same category, and only what is or was for sale', async () => {
    const store = setUp();

    const similar = TestBed.runInInjectionContext(() =>
      store.similar(() => ({ listing: MINE, words: '' })),
    );

    await expect
      .poll(() =>
        similar
          .value()
          ?.items.map(({ id }) => id)
          .toSorted(),
      )
      .toEqual(['demo:1', 'demo:2']);
  });

  it('waits for more than two letters', async () => {
    const store = setUp();

    const similar = TestBed.runInInjectionContext(() =>
      store.similar(() => ({ words: 'co' })),
    );

    await expect.poll(() => similar.status()).toBe('idle');
  });
});

describe('valuationStart', () => {
  it.each([
    [{ listingId: 'demo:1', words: 'Old boat' }, '?listing=demo%3A1'],
    [{ words: 'Old boat' }, '?words=Old%20boat'],
    [{}, ''],
  ])('opens the page about %o', async (params, query) => {
    setUp();

    await TestBed.runInInjectionContext(() =>
      valuationStart(params as Parameters<typeof valuationStart>[0]),
    );

    expect(decodeURIComponent(TestBed.inject(Router).url)).toBe(
      decodeURIComponent(`/wheels/services/valuation${query}`),
    );
  });
});

function setUp(): ValuationStore {
  TestBed.configureTestingModule({
    providers: [
      provideMarket({ market: 'wheels' }),
      provideApiClientFake(),
      provideListingRepositoryFake(),
      provideQuoteRepositoryFake(),
      provideRouter([{ path: '**', children: [] }]),
    ],
  });
  TestBed.inject(ListingRepositoryFake).setListings([
    MINE,
    listingMother.build({
      id: 'demo:2',
      categoryId: 'demo:3',
      status: 'sold',
    }),
    listingMother.build({
      id: 'demo:3',
      categoryId: 'demo:3',
      status: 'rejected',
    }),
    listingMother.build({ id: 'demo:4', categoryId: 'demo:9' }),
  ]);
  return TestBed.inject(ValuationStore);
}
