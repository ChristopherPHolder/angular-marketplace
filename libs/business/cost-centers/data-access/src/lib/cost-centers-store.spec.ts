import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  CompanyRepositoryFake,
  companyMother,
  provideCompanyRepositoryFake,
} from '@marketplace/entities/company/testing';
import { CostCentersStore } from './cost-centers-store';

describe(CostCentersStore, () => {
  it('lists again after something was removed', async () => {
    const { store, companyFake } = createStore();
    companyFake.setCompanies(companyMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('counts the ones that fit', async () => {
    const { store, companyFake } = createStore();
    companyFake.setCompanies(companyMother.list(4));

    const count = TestBed.runInInjectionContext(() => store.count());

    await expect.poll(count).toBe(4);
  });

  it('reads and keeps what belongs to a page', async () => {
    const { store, api } = createStore();
    const path = 'markets/wheels/settings/business/cost-centers/cost-centers';
    api.onGet(path, { name: 'Harbour' });

    const settings = TestBed.runInInjectionContext(() =>
      store.settings('cost-centers'),
    );
    await expect.poll(() => settings.value()).toEqual({ name: 'Harbour' });
    await store.keep('cost-centers', { name: 'Orchard' });

    expect(api.writes).toMatchObject([
      { method: 'PUT', path, body: { name: 'Orchard' } },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideCompanyRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(CostCentersStore),
      api: TestBed.inject(ApiClientFake),
      companyFake: TestBed.inject(CompanyRepositoryFake),
    };
  }
});
