import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideAuctionSaleRepositoryFake } from '@marketplace/entities/auction-sale/testing';
import { provideConsignmentRepositoryFake } from '@marketplace/entities/consignment/testing';
import { provideListingRepositoryFake } from '@marketplace/entities/listing/testing';
import {
  LotRepositoryFake,
  lotMother,
  provideLotRepositoryFake,
} from '@marketplace/entities/lot/testing';
import { provideOfferRepositoryFake } from '@marketplace/entities/offer/testing';
import { provideUserRepositoryFake } from '@marketplace/entities/user/testing';
import { UnsoldStore } from './unsold-store';

describe(UnsoldStore, () => {
  it('lists again after something was removed', async () => {
    const { store, lotFake } = createStore();
    lotFake.setLots(lotMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(store.steps(lotMother.build({ status: 'draft' }))).toContainEqual({
      value: 'open',
      label: 'Open again',
    });
    expect(store.steps(lotMother.build({ status: 'sold' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, lotFake } = createStore();
    const lot = lotMother.build({ status: 'draft' });
    lotFake.setLots([lot]);

    await expect(store.move(lot, 'open')).resolves.toMatchObject({
      status: 'open',
    });

    expect(lotFake.getLots()).toMatchObject([{ status: 'open' }]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'offer-after-the-sale',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'saleroom/unsold/offer-after-the-sale',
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
        provideLotRepositoryFake(),
        provideOfferRepositoryFake(),
        provideListingRepositoryFake(),
        provideAuctionSaleRepositoryFake(),
        provideConsignmentRepositoryFake(),
        provideUserRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(UnsoldStore),
      api: TestBed.inject(ApiClientFake),
      lotFake: TestBed.inject(LotRepositoryFake),
    };
  }
});
