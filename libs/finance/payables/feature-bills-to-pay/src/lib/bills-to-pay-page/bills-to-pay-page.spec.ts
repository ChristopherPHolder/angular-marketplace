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
import { invoiceTitle } from '@marketplace/entities/invoice/model';
import {
  InvoiceRepositoryFake,
  invoiceMother,
} from '@marketplace/entities/invoice/testing';
import {
  PayablesSeed,
  providePayablesFakes,
} from '@marketplace/finance/payables/testing';
import { BillsToPayPage } from '../bills-to-pay-page/bills-to-pay-page';

describe(BillsToPayPage, () => {
  it('shows what there is', async () => {
    const invoices = invoiceMother.list(3, { status: 'open' });
    await openPage({ invoices });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Bills to pay' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(invoiceTitle(invoices[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage(
      { invoices: invoiceMother.list(2, { status: 'open' }) },
      '?q=xyzzy',
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const invoices = invoiceMother.list(1, { status: 'open' });
    await openPage({ invoices }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(InvoiceRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(invoiceTitle(invoices[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({ invoices: invoiceMother.list(2, { status: 'open' }) });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Mark as paid (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(InvoiceRepositoryFake)
          .getInvoices()
          .map(({ status }) => status),
      )
      .toEqual(['paid', 'paid']);
  });

  async function openPage(seed: PayablesSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        providePayablesFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: BillsToPayPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(InvoiceRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
