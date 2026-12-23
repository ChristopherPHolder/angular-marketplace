import { TestBed } from '@angular/core/testing';
import { StoragePlaceRepository } from '@marketplace/entities/storage-place/data-access';
import {
  StoragePlaceRepositoryFake,
  storagePlaceMother,
} from '@marketplace/entities/storage-place/testing';
import { PlacesStore } from '@marketplace/warehouse/places/data-access';
import { providePlacesFakes } from './provide-places-fakes';

describe(providePlacesFakes, () => {
  it('starts with a few storage places', async () => {
    TestBed.configureTestingModule({ providers: [providePlacesFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(PlacesStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        providePlacesFakes({
          storagePlaces: [storagePlaceMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(StoragePlaceRepositoryFake).getStoragePlaces(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [providePlacesFakes()] });
    TestBed.inject(StoragePlaceRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(StoragePlaceRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
