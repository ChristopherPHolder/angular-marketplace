import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { Notifications } from '@marketplace/core/notifications/util';
import { provideListingRepositoryFake } from '@marketplace/entities/listing/testing';
import {
  OfferRepositoryFake,
  offerMother,
  provideOfferRepositoryFake,
} from '@marketplace/entities/offer/testing';
import { OffersStore } from './offers-store';

describe(OffersStore, () => {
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

  it('tells others about a new one', async () => {
    const { store } = createStore();

    await store.offer(offerMother.build());

    expect(TestBed.inject(Notifications).open()).toMatchObject([
      { topic: 'offer.received' },
    ]);
  });

  it('loads again when it hears something', async () => {
    const { store, offerFake } = createStore();
    offerFake.setOffers(offerMother.list(1));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(1);

    offerFake.setOffers(offerMother.list(2));
    TestBed.inject(Notifications).push({
      topic: 'offer.accepted',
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
      store: TestBed.inject(OffersStore),
      offerFake: TestBed.inject(OfferRepositoryFake),
    };
  }
});
