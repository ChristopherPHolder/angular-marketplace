import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { CompanyRepository } from '@marketplace/entities/company/data-access';
import {
  CompanyRepositoryFake,
  companyMother,
} from '@marketplace/entities/company/testing';
import { DelegatedAdminStore } from '@marketplace/identity/delegated-admin/data-access';
import { provideDelegatedAdminFakes } from './provide-delegated-admin-fakes';

describe(provideDelegatedAdminFakes, () => {
  it('starts with a few companies', async () => {
    TestBed.configureTestingModule({
      providers: [provideDelegatedAdminFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(DelegatedAdminStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideDelegatedAdminFakes({
          companies: [companyMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(CompanyRepositoryFake).getCompanies()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({
      providers: [provideDelegatedAdminFakes()],
    });
    TestBed.inject(CompanyRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(CompanyRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
