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
import { provideItemRepositoryFake } from '@marketplace/entities/item/testing';
import { BrandRegistryStore } from './brand-registry-store';

describe(BrandRegistryStore, () => {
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

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send('register-a-brand', { note: 'Tuesday, please' }, 'demo:7');

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'catalog-ops/brand-registry/register-a-brand',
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
        provideCompanyRepositoryFake(),
        provideItemRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(BrandRegistryStore),
      api: TestBed.inject(ApiClientFake),
      companyFake: TestBed.inject(CompanyRepositoryFake),
    };
  }
});
