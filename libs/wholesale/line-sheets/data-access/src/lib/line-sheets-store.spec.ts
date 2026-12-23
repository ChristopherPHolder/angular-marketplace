import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  CatalogRepositoryFake,
  catalogMother,
  provideCatalogRepositoryFake,
} from '@marketplace/entities/catalog/testing';
import { provideItemRepositoryFake } from '@marketplace/entities/item/testing';
import { LineSheetsStore } from './line-sheets-store';

describe(LineSheetsStore, () => {
  it('lists again after something was removed', async () => {
    const { store, catalogFake } = createStore();
    catalogFake.setCatalogs(catalogMother.list(3));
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
      store.steps(catalogMother.build({ status: 'draft' })),
    ).toContainEqual({ value: 'published', label: 'Publish' });
    expect(store.steps(catalogMother.build({ status: 'archived' }))).toEqual(
      [],
    );
  });

  it('takes a step', async () => {
    const { store, catalogFake } = createStore();
    const catalog = catalogMother.build({ status: 'draft' });
    catalogFake.setCatalogs([catalog]);

    await expect(store.move(catalog, 'published')).resolves.toMatchObject({
      status: 'published',
    });

    expect(catalogFake.getCatalogs()).toMatchObject([{ status: 'published' }]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'compose-a-line-sheet',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'wholesale/line-sheets/compose-a-line-sheet',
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
        provideCatalogRepositoryFake(),
        provideItemRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(LineSheetsStore),
      api: TestBed.inject(ApiClientFake),
      catalogFake: TestBed.inject(CatalogRepositoryFake),
    };
  }
});
