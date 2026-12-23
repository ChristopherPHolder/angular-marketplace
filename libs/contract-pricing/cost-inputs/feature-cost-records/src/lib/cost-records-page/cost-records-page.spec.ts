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
  CostInputsSeed,
  provideCostInputsFakes,
} from '@marketplace/contract-pricing/cost-inputs/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { supplierPriceTitle } from '@marketplace/entities/supplier-price/model';
import {
  SupplierPriceRepositoryFake,
  supplierPriceMother,
} from '@marketplace/entities/supplier-price/testing';
import { CostRecordsPage } from '../cost-records-page/cost-records-page';

describe(CostRecordsPage, () => {
  it('shows what there is', async () => {
    const supplierPrices = supplierPriceMother.list(3, {});
    await openPage({ supplierPrices });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Cost records' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(supplierPriceTitle(supplierPrices[0])))
        .length,
    ).toBeGreaterThan(0);
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage(
      { supplierPrices: supplierPriceMother.list(2, {}) },
      '?q=xyzzy',
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const supplierPrices = supplierPriceMother.list(1, {});
    await openPage({ supplierPrices }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(SupplierPriceRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(supplierPriceTitle(supplierPrices[0])))
        .length,
    ).toBeGreaterThan(0);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = supplierPriceMother.list(2);
    await openPage(
      {
        supplierPrices: [
          { ...first, status: 'asked' },
          { ...second, status: 'offered' },
        ],
      },
      '?status=offered',
    );

    expect(
      (await screen.findAllByText(supplierPriceTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(supplierPriceTitle(first))).toEqual([]);
  });

  async function openPage(seed: CostInputsSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideCostInputsFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: CostRecordsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(SupplierPriceRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
