import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { ListingStatus } from '@marketplace/entities/listing/model';
import {
  ListingRepositoryFake,
  listingMother,
  provideListingRepositoryFake,
} from '@marketplace/entities/listing/testing';
import { InventoryStore } from './inventory-store';

describe(InventoryStore, () => {
  it('leaves it to us what goes live the first time', () => {
    const { store } = createStore();
    const stepsFrom = (status: ListingStatus) =>
      store.nextOf(listingMother.build({ status }));

    expect(stepsFrom('draft')).toEqual(['review']);
    expect(stepsFrom('review')).toEqual(['draft']);
    expect(stepsFrom('paused')).toContain('live');
    expect(stepsFrom('live')).not.toContain('expired');
  });

  it('changes many, each in its own way, and says which stayed', async () => {
    const { store, listingFake } = createStore();
    listingFake.set(listingMother.list(2));

    const stayed = await store.changeAll(
      new Map([
        ['demo:1', { quantity: 4 }],
        ['demo:gone', { quantity: 9 }],
        ['demo:2', { title: 'Another name' }],
      ]),
    );

    expect(stayed).toEqual(['demo:gone']);
    expect(listingFake.all()).toMatchObject([
      { quantity: 4 },
      { title: 'Another name' },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideListingRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(InventoryStore),
      listingFake: TestBed.inject(ListingRepositoryFake),
    };
  }
});
