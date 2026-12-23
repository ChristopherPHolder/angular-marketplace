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
import {
  TaxReportsSeed,
  provideTaxReportsFakes,
} from '@marketplace/earnings/tax-reports/testing';
import { invoiceTitle } from '@marketplace/entities/invoice/model';
import {
  InvoiceRepositoryFake,
  invoiceMother,
} from '@marketplace/entities/invoice/testing';
import { TaxReportsPage } from '../tax-reports-page/tax-reports-page';

describe(TaxReportsPage, () => {
  it('shows what there is', async () => {
    const invoices = invoiceMother.list(3, { kind: 'fees' });
    await openPage({ invoices });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Tax reports' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(invoiceTitle(invoices[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage(
      { invoices: invoiceMother.list(2, { kind: 'fees' }) },
      '?q=xyzzy',
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const invoices = invoiceMother.list(1, { kind: 'fees' });
    await openPage({ invoices }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(InvoiceRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(invoiceTitle(invoices[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = invoiceMother.list(2, { kind: 'fees' });
    await openPage(
      {
        invoices: [
          { ...first, status: 'draft' },
          { ...second, status: 'open' },
        ],
      },
      '?status=open',
    );

    expect(
      (await screen.findAllByText(invoiceTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(invoiceTitle(first))).toEqual([]);
  });

  async function openPage(seed: TaxReportsSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideTaxReportsFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: TaxReportsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(InvoiceRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
