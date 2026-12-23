import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  StoragePlaceRepositoryFake,
  provideStoragePlaceRepositoryFake,
  storagePlaceMother,
} from '@marketplace/entities/storage-place/testing';
import { PlacesStore } from './places-store';

describe(PlacesStore, () => {
  it('lists again after something was removed', async () => {
    const { store, storagePlaceFake } = createStore();
    storagePlaceFake.setStoragePlaces(storagePlaceMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(
      store.steps(storagePlaceMother.build({ status: 'open' })),
    ).toContainEqual({ value: 'blocked', label: 'Block', isFinal: true });
  });

  it('takes a step', async () => {
    const { store, storagePlaceFake } = createStore();
    const storagePlace = storagePlaceMother.build({ status: 'open' });
    storagePlaceFake.setStoragePlaces([storagePlace]);

    await expect(store.move(storagePlace, 'blocked')).resolves.toMatchObject({
      status: 'blocked',
    });

    expect(storagePlaceFake.getStoragePlaces()).toMatchObject([
      { status: 'blocked' },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideStoragePlaceRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(PlacesStore),
      storagePlaceFake: TestBed.inject(StoragePlaceRepositoryFake),
    };
  }
});
