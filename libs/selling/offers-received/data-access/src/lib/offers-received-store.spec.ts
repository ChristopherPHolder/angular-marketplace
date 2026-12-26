import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { Notifications } from '@marketplace/core/notifications/util';
import { provideListingRepositoryFake } from '@marketplace/entities/listing/testing';
import {
  OfferRepositoryFake,
  offerMother,
  provideOfferRepositoryFake,
} from '@marketplace/entities/offer/testing';
import { OffersReceivedStore } from './offers-received-store';

describe(OffersReceivedStore, () => {
  it('tells others once it is accepted', async () => {
    const { store, offerFake } = createStore();
    const offer = offerMother.build({ status: 'open' });
    offerFake.set([offer]);

    await store.move(offer, 'accepted');

    expect(TestBed.inject(Notifications).open()).toMatchObject([
      { topic: 'offer.accepted' },
    ]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send('answer-an-offer', { note: 'Tuesday, please' }, 'demo:7');

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'selling/offers-received/answer-an-offer',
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
        provideOfferRepositoryFake(),
        provideListingRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(OffersReceivedStore),
      api: TestBed.inject(ApiClientFake),
      offerFake: TestBed.inject(OfferRepositoryFake),
    };
  }
});
