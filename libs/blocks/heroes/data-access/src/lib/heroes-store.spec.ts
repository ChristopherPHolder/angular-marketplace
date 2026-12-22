import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideCategoryRepositoryFake } from '@marketplace/entities/category/testing';
import { provideGuideRepositoryFake } from '@marketplace/entities/guide/testing';
import { provideListingRepositoryFake } from '@marketplace/entities/listing/testing';
import { HeroesStore } from './heroes-store';

describe(HeroesStore, () => {
  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send('call-back', { note: 'Tuesday, please' }, 'demo:7');

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'blocks/heroes/call-back',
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
        provideListingRepositoryFake(),
        provideCategoryRepositoryFake(),
        provideGuideRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(HeroesStore),
      api: TestBed.inject(ApiClientFake),
    };
  }
});
