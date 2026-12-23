import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideAuctionSaleRepositoryFake } from '@marketplace/entities/auction-sale/testing';
import { provideConsignmentRepositoryFake } from '@marketplace/entities/consignment/testing';
import { provideListingRepositoryFake } from '@marketplace/entities/listing/testing';
import {
  LotRepositoryFake,
  lotMother,
  provideLotRepositoryFake,
} from '@marketplace/entities/lot/testing';
import { provideUserRepositoryFake } from '@marketplace/entities/user/testing';
import { LotsStore } from './lots-store';

describe(LotsStore, () => {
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

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideLotRepositoryFake(),
        provideListingRepositoryFake(),
        provideAuctionSaleRepositoryFake(),
        provideConsignmentRepositoryFake(),
        provideUserRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(LotsStore),
      lotFake: TestBed.inject(LotRepositoryFake),
    };
  }
});
