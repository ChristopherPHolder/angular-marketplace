import { TestBed } from '@angular/core/testing';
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
  it('lists again after something changed', async () => {
    const { store, offerFake } = createStore();
    offerFake.setOffers(offerMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.change('demo:2', { status: 'declined' });

    await expect
      .poll(() => page.value()?.items.find(({ id }) => id === 'demo:2')?.status)
      .toBe('declined');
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

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideOfferRepositoryFake(),
        provideListingRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(OffersReceivedStore),
      offerFake: TestBed.inject(OfferRepositoryFake),
    };
  }
});
