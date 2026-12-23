import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  CustomerPricesSeed,
  provideCustomerPricesFakes,
} from '@marketplace/contract-pricing/customer-prices/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { companyTitle } from '@marketplace/entities/company/model';
import {
  CompanyRepositoryFake,
  companyMother,
} from '@marketplace/entities/company/testing';
import { CustomerPricesPage } from '../customer-prices-page/customer-prices-page';

describe(CustomerPricesPage, () => {
  it('shows what there is', async () => {
    const companies = companyMother.list(3, {});
    await openPage({ companies });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Customer prices' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(companyTitle(companies[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      companies: [
        companyMother.build({ id: 'demo:1', name: 'Lantern' }),
        companyMother.build({ id: 'demo:2', name: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ companies: companyMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const companies = companyMother.list(1, {});
    await openPage({ companies }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(CompanyRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(companyTitle(companies[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = companyMother.list(2);
    await openPage(
      {
        companies: [
          { ...first, status: 'prospect' },
          { ...second, status: 'active' },
        ],
      },
      '?status=active',
    );

    expect(
      (await screen.findAllByText(companyTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(companyTitle(first))).toEqual([]);
  });

  async function openPage(
    seed: CustomerPricesSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideCustomerPricesFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: CustomerPricesPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(CompanyRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
