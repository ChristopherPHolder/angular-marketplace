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
  it('lists again after something was removed', async () => {
    const { store, offerFake } = createStore();
    offerFake.setOffers(offerMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(store.steps(offerMother.build({ status: 'open' }))).toContainEqual({
      value: 'countered',
      label: 'Ask for more',
    });
    expect(store.steps(offerMother.build({ status: 'accepted' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, offerFake } = createStore();
    const offer = offerMother.build({ status: 'open' });
    offerFake.setOffers([offer]);

    await expect(store.move(offer, 'countered')).resolves.toMatchObject({
      status: 'countered',
    });

    expect(offerFake.getOffers()).toMatchObject([{ status: 'countered' }]);
  });

  it('tells others once it is accepted', async () => {
    const { store, offerFake } = createStore();
    const offer = offerMother.build({ status: 'open' });
    offerFake.setOffers([offer]);

    await store.move(offer, 'accepted');

    expect(TestBed.inject(Notifications).open()).toMatchObject([
      { topic: 'offer.accepted' },
    ]);
  });

  it('loads again when it hears something', async () => {
    const { store, offerFake } = createStore();
    offerFake.setOffers(offerMother.list(1));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(1);

    offerFake.setOffers(offerMother.list(2));
    TestBed.inject(Notifications).push({
      topic: 'offer.received',
      text: 'Something happened',
    });

    await expect.poll(() => page.value()?.total).toBe(2);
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
