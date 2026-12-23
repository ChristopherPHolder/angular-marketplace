import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { CompanyRepository } from '@marketplace/entities/company/data-access';
import {
  CompanyRepositoryFake,
  companyMother,
} from '@marketplace/entities/company/testing';
import { CreditRiskStore } from '@marketplace/treasury/credit-risk/data-access';
import { provideCreditRiskFakes } from './provide-credit-risk-fakes';

describe(provideCreditRiskFakes, () => {
  it('starts with a few companies', async () => {
    TestBed.configureTestingModule({
      providers: [provideCreditRiskFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(CreditRiskStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideCreditRiskFakes({
          companies: [companyMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(CompanyRepositoryFake).getCompanies()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideCreditRiskFakes()] });
    TestBed.inject(CompanyRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(CompanyRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
