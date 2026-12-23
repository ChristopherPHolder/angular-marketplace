import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { Notifications } from '@marketplace/core/notifications/util';
import { provideAuctionSaleRepositoryFake } from '@marketplace/entities/auction-sale/testing';
import { provideConsignmentRepositoryFake } from '@marketplace/entities/consignment/testing';
import { provideInvoiceRepositoryFake } from '@marketplace/entities/invoice/testing';
import { provideListingRepositoryFake } from '@marketplace/entities/listing/testing';
import {
  LotRepositoryFake,
  lotMother,
  provideLotRepositoryFake,
} from '@marketplace/entities/lot/testing';
import { provideUserRepositoryFake } from '@marketplace/entities/user/testing';
import { SettlementStore } from './settlement-store';

describe(SettlementStore, () => {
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

  it('counts the ones that fit', async () => {
    const { store, lotFake } = createStore();
    lotFake.setLots(lotMother.list(4));

    const count = TestBed.runInInjectionContext(() => store.count());

    await expect.poll(count).toBe(4);
  });

  it('loads again when it hears something', async () => {
    const { store, lotFake } = createStore();
    lotFake.setLots(lotMother.list(1));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(1);

    lotFake.setLots(lotMother.list(2));
    TestBed.inject(Notifications).push({
      topic: 'lot.sold',
      text: 'Something happened',
    });

    await expect.poll(() => page.value()?.total).toBe(2);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideLotRepositoryFake(),
        provideInvoiceRepositoryFake(),
        provideListingRepositoryFake(),
        provideAuctionSaleRepositoryFake(),
        provideConsignmentRepositoryFake(),
        provideUserRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(SettlementStore),
      lotFake: TestBed.inject(LotRepositoryFake),
    };
  }
});
