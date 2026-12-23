import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { supplierTitle } from '@marketplace/entities/supplier/model';
import {
  SupplierRepositoryFake,
  supplierMother,
} from '@marketplace/entities/supplier/testing';
import {
  SupplierDiscoverySeed,
  provideSupplierDiscoveryFakes,
} from '@marketplace/sourcing/supplier-discovery/testing';
import { SupplierSearchResultsPage } from '../supplier-search-results-page/supplier-search-results-page';

describe(SupplierSearchResultsPage, () => {
  it('shows what there is', async () => {
    const suppliers = supplierMother.list(3, {});
    await openPage({ suppliers });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Supplier search results',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(supplierTitle(suppliers[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      suppliers: [
        supplierMother.build({ id: 'demo:1', name: 'Lantern' }),
        supplierMother.build({ id: 'demo:2', name: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ suppliers: supplierMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const suppliers = supplierMother.list(1, {});
    await openPage({ suppliers }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(SupplierRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(supplierTitle(suppliers[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({
      suppliers: supplierMother.list(2, { status: 'proposed' }),
    });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Approve (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(SupplierRepositoryFake)
          .getSuppliers()
          .map(({ status }) => status),
      )
      .toEqual(['approved', 'approved']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = supplierMother.list(2);
    await openPage(
      {
        suppliers: [
          { ...first, status: 'proposed' },
          { ...second, status: 'approved' },
        ],
      },
      '?status=approved',
    );

    expect(
      (await screen.findAllByText(supplierTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(supplierTitle(first))).toEqual([]);
  });

  async function openPage(
    seed: SupplierDiscoverySeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideSupplierDiscoveryFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: SupplierSearchResultsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(SupplierRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
