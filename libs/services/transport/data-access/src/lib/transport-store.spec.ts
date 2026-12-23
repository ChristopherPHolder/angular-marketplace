import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  provideSignedInUser,
  userMother,
} from '@marketplace/core/session/testing';
import { provideListingRepositoryFake } from '@marketplace/entities/listing/testing';
import {
  provideQuoteRepositoryFake,
  quoteMother,
} from '@marketplace/entities/quote/testing';
import { transportQuote } from './transport-quote';
import { TransportStore } from './transport-store';

const OFFERS = 'markets/wheels/areas/services/offers/transport';

describe(TransportStore, () => {
  it('sends places the way the server reads them, and opens the offer', async () => {
    const { store, api, router } = setUp();
    api.onPost(OFFERS, quoteMother.build({ id: 'demo:9' }));

    await store.ask(
      {
        from: {
          label: 'Tarnwick',
          coordinates: { latitude: 40, longitude: -30 },
        },
        to: {
          label: 'Mill Lane 4',
          coordinates: { latitude: 41, longitude: -30 },
        },
        kilograms: 400,
        canRoll: true,
        hasStairs: false,
        service: 'tour',
      },
      'demo:7',
    );

    expect(router.url).toBe('/wheels/services/overview/service-offer/demo:9');
    expect(api.writes).toMatchObject([
      {
        body: {
          listingId: 'demo:7',
          choice: {
            from: 'Tarnwick@40.0000,-30.0000',
            to: 'Mill Lane 4@41.0000,-30.0000',
            day: '',
          },
        },
      },
    ]);
  });
});

describe('transportQuote', () => {
  it('opens the question about what was pressed', async () => {
    const { router } = setUp();

    await TestBed.runInInjectionContext(() =>
      transportQuote({ listingId: 'demo:4' }),
    );

    expect(router.url).toBe('/wheels/services/transport?listing=demo:4');
  });
});

function setUp() {
  TestBed.configureTestingModule({
    providers: [
      provideMarket({ market: 'wheels' }),
      provideSignedInUser(userMother.buyer()),
      provideApiClientFake(),
      provideListingRepositoryFake(),
      provideQuoteRepositoryFake(),
      provideRouter([{ path: '**', children: [] }]),
    ],
  });
  return {
    store: TestBed.inject(TransportStore),
    api: TestBed.inject(ApiClientFake),
    router: TestBed.inject(Router),
  };
}
