import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { supplierPriceTitle } from '@marketplace/entities/supplier-price/model';
import {
  SupplierPriceRepositoryFake,
  supplierPriceMother,
} from '@marketplace/entities/supplier-price/testing';
import {
  SupplierPricesSeed,
  provideSupplierPricesFakes,
} from '@marketplace/purchasing/supplier-prices/testing';
import { SupplierPricesPage } from '../supplier-prices-page/supplier-prices-page';

describe(SupplierPricesPage, () => {
  it('shows what there is', async () => {
    const supplierPrices = supplierPriceMother.list(3, {});
    await openPage({ supplierPrices });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Supplier prices' }),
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

  it('does the same with several at once', async () => {
    await openPage({
      supplierPrices: supplierPriceMother.list(2, { status: 'asked' }),
    });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'End it (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(SupplierPriceRepositoryFake)
          .getSupplierPrices()
          .map(({ status }) => status),
      )
      .toEqual(['ended', 'ended']);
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

  async function openPage(
    seed: SupplierPricesSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideSupplierPricesFakes(seed),
        provideRouter(
          [{ path: 'page', component: SupplierPricesPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(SupplierPriceRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
