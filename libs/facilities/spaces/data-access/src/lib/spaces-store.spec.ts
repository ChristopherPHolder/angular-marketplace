import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  AssetRepositoryFake,
  assetMother,
  provideAssetRepositoryFake,
} from '@marketplace/entities/asset/testing';
import { provideBookingRepositoryFake } from '@marketplace/entities/booking/testing';
import { SpacesStore } from './spaces-store';

describe(SpacesStore, () => {
  it('lists again after something was removed', async () => {
    const { store, assetFake } = createStore();
    assetFake.setAssets(assetMother.list(3));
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
      store.steps(assetMother.build({ status: 'available' })),
    ).toContainEqual({ value: 'workshop', label: 'Send to the workshop' });
    expect(store.steps(assetMother.build({ status: 'retired' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, assetFake } = createStore();
    const asset = assetMother.build({ status: 'available' });
    assetFake.setAssets([asset]);

    await expect(store.move(asset, 'workshop')).resolves.toMatchObject({
      status: 'workshop',
    });

    expect(assetFake.getAssets()).toMatchObject([{ status: 'workshop' }]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send('book-a-room', { note: 'Tuesday, please' }, 'demo:7');

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'facilities/spaces/book-a-room',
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
        provideAssetRepositoryFake(),
        provideBookingRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(SpacesStore),
      api: TestBed.inject(ApiClientFake),
      assetFake: TestBed.inject(AssetRepositoryFake),
    };
  }
});
