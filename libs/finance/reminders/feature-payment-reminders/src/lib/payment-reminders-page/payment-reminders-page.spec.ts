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
  RemindersSeed,
  provideRemindersFakes,
} from '@marketplace/finance/reminders/testing';
import { PaymentRemindersPage } from '../payment-reminders-page/payment-reminders-page';

describe(PaymentRemindersPage, () => {
  it('shows what there is', async () => {
    const invoices = invoiceMother.list(3, { status: 'overdue' });
    await openPage({ invoices });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Payment reminders',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(invoiceTitle(invoices[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage(
      { invoices: invoiceMother.list(2, { status: 'overdue' }) },
      '?q=xyzzy',
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const invoices = invoiceMother.list(1, { status: 'overdue' });
    await openPage({ invoices }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(InvoiceRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(invoiceTitle(invoices[0]))).length,
    ).toBeGreaterThan(0);
  });

  async function openPage(seed: RemindersSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideRemindersFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: PaymentRemindersPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(InvoiceRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
