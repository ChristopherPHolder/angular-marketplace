import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import { provideActionsFake } from '@marketplace/core/actions/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import {
  CompanyStatus,
  companyTitle,
} from '@marketplace/entities/company/model';
import {
  CompanyRepositoryFake,
  companyMother,
} from '@marketplace/entities/company/testing';
import { provideDelegatedAdminFakes } from '@marketplace/identity/delegated-admin/testing';
import { DelegatedAdministratorPage } from '../delegated-administrator-page/delegated-administrator-page';

describe(DelegatedAdministratorPage, () => {
  it('shows the one from the address', async () => {
    openPage();

    expect(
      (await screen.findAllByText(companyTitle(ONE))).length,
    ).toBeGreaterThan(0);
    await expect.poll(() => document.title).toContain(companyTitle(ONE));
  });

  it('says so when it is gone', async () => {
    openPage({ id: 'demo:404' });

    expect(await screen.findByText('This isn’t here any more')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(companyTitle(ONE))).length,
    ).toBeGreaterThan(0);
  });

  it('takes the next step', async () => {
    const fake = openPage({ status: 'prospect' });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Make active' }),
    );

    await expect
      .poll(() => fake.getCompanies())
      .toMatchObject([{ status: 'active' }]);
  });

  const ONE = companyMother.build({ id: 'demo:4' });

  function openPage({
    id = ONE.id,
    refusal,
    status = ONE.status,
  }: {
    readonly id?: string;
    readonly refusal?: number;
    readonly status?: CompanyStatus;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideDelegatedAdminFakes({ companies: [{ ...ONE, status }] }),
        provideApiClientFake(),
        provideActionsFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id })) },
        },
      ],
    });
    const fake = TestBed.inject(CompanyRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(DelegatedAdministratorPage);
    return fake;
  }
});
