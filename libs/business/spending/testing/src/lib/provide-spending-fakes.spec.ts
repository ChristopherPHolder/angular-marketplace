import { TestBed } from '@angular/core/testing';
import { SpendingStore } from '@marketplace/business/spending/data-access';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { CompanyRepository } from '@marketplace/entities/company/data-access';
import {
  CompanyRepositoryFake,
  companyMother,
} from '@marketplace/entities/company/testing';
import { provideSpendingFakes } from './provide-spending-fakes';

describe(provideSpendingFakes, () => {
  it('starts with a few companies', async () => {
    TestBed.configureTestingModule({
      providers: [provideSpendingFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(SpendingStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideSpendingFakes({
          companies: [companyMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(CompanyRepositoryFake).getCompanies()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideSpendingFakes()] });
    TestBed.inject(CompanyRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(CompanyRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
