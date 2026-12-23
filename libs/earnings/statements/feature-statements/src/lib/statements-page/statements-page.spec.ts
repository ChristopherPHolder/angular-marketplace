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
  StatementsSeed,
  provideStatementsFakes,
} from '@marketplace/earnings/statements/testing';
import { invoiceTitle } from '@marketplace/entities/invoice/model';
import {
  InvoiceRepositoryFake,
  invoiceMother,
} from '@marketplace/entities/invoice/testing';
import { StatementsPage } from '../statements-page/statements-page';

describe(StatementsPage, () => {
  it('shows what there is', async () => {
    const invoices = invoiceMother.list(3, {});
    await openPage({ invoices });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Statements' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(invoiceTitle(invoices[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ invoices: invoiceMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const invoices = invoiceMother.list(1, {});
    await openPage({ invoices }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(InvoiceRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(invoiceTitle(invoices[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = invoiceMother.list(2);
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

  async function openPage(seed: StatementsSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideStatementsFakes(seed),
        provideRouter(
          [{ path: 'page', component: StatementsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(InvoiceRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
