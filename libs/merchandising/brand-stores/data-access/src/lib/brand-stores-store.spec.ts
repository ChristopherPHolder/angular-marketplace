import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideCollectionRepositoryFake } from '@marketplace/entities/collection/testing';
import {
  CompanyRepositoryFake,
  companyMother,
  provideCompanyRepositoryFake,
} from '@marketplace/entities/company/testing';
import { BrandStoresStore } from './brand-stores-store';

describe(BrandStoresStore, () => {
  it('lists what is there, and nothing while there is no request', async () => {
    const { store, companyFake } = createStore();
    companyFake.setCompanies(companyMother.list(3));

    const page = TestBed.runInInjectionContext(() =>
      store.companies(() => ({ pageSize: 2 })),
    );
    const nothing = TestBed.runInInjectionContext(() =>
      store.companies(() => undefined),
    );

    await expect.poll(() => page.value()?.items.length).toBe(2);
    expect(nothing.value()).toBeUndefined();
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideCompanyRepositoryFake(),
        provideCollectionRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(BrandStoresStore),
      companyFake: TestBed.inject(CompanyRepositoryFake),
    };
  }
});
