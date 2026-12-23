import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  GuideRepositoryFake,
  guideMother,
  provideGuideRepositoryFake,
} from '@marketplace/entities/guide/testing';
import { provideMediaAssetRepositoryFake } from '@marketplace/entities/media-asset/testing';
import { provideUserRepositoryFake } from '@marketplace/entities/user/testing';
import { StoriesStore } from './stories-store';

describe(StoriesStore, () => {
  it('lists again after something was removed', async () => {
    const { store, guideFake } = createStore();
    guideFake.setGuides(guideMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('counts the ones that fit', async () => {
    const { store, guideFake } = createStore();
    guideFake.setGuides(guideMother.list(4));

    const count = TestBed.runInInjectionContext(() => store.count());

    await expect.poll(count).toBe(4);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideGuideRepositoryFake(),
        provideMediaAssetRepositoryFake(),
        provideUserRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(StoriesStore),
      guideFake: TestBed.inject(GuideRepositoryFake),
    };
  }
});
