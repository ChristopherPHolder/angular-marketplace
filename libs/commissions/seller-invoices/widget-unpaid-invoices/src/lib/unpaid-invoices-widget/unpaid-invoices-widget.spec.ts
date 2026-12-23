import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  SellerInvoicesSeed,
  provideSellerInvoicesFakes,
} from '@marketplace/commissions/seller-invoices/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  InvoiceRepositoryFake,
  invoiceMother,
} from '@marketplace/entities/invoice/testing';
import { UnpaidInvoicesWidget } from '../unpaid-invoices-widget/unpaid-invoices-widget';

describe(UnpaidInvoicesWidget, () => {
  it('shows no more than the market wants', async () => {
    mountUnpaidInvoices({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(invoiceMother.list(4).map((one) => one.number))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountUnpaidInvoices({ label: 'In a tab' });

    await screen.findAllByText(invoiceMother.list(1)[0].number);
    expect(
      screen.queryByRole('heading', { name: 'Unpaid invoices' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountUnpaidInvoices({
      seed: { invoices: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Every invoice is paid');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountUnpaidInvoices({ seed: { invoices: [] } });

    const words = await screen.findByText('Every invoice is paid');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountUnpaidInvoices({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountUnpaidInvoices();

    expect(
      (await screen.findAllByText(invoiceMother.list(1)[0].number)).length,
    ).toBeGreaterThan(0);
  });

  function mountUnpaidInvoices({
    seed = {
      invoices: invoiceMother.list(4, {
        status: 'open',
        dueAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: SellerInvoicesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideSellerInvoicesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(InvoiceRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(UnpaidInvoicesWidget);
    return repository;
  }
});
