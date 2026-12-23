import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  CompanyRepositoryFake,
  companyMother,
} from '@marketplace/entities/company/testing';
import {
  DelegatedAdminSeed,
  provideDelegatedAdminFakes,
} from '@marketplace/identity/delegated-admin/testing';
import { CompaniesWithoutAdminWidget } from '../companies-without-admin-widget/companies-without-admin-widget';

describe(CompaniesWithoutAdminWidget, () => {
  it('shows no more than the market wants', async () => {
    mountCompaniesWithoutAdmin({ options: { count: 2 } });

    await screen.findAllByText(companyMother.list(1)[0].name);
    expect(screen.queryByText(companyMother.list(3)[2].name)).toBeNull();
  });

  it('leaves the heading to a tab around it', async () => {
    mountCompaniesWithoutAdmin({ label: 'In a tab' });

    await screen.findAllByText(companyMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Companies without admin' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountCompaniesWithoutAdmin({
      seed: { companies: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Every company has an admin');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountCompaniesWithoutAdmin({ seed: { companies: [] } });

    const words = await screen.findByText('Every company has an admin');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountCompaniesWithoutAdmin({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountCompaniesWithoutAdmin();

    expect(
      (await screen.findAllByText(companyMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountCompaniesWithoutAdmin({
    seed = {
      companies: companyMother.list(4, {
        status: 'active',
        managerId: undefined,
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: DelegatedAdminSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideDelegatedAdminFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(CompanyRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(CompaniesWithoutAdminWidget);
    return repository;
  }
});
