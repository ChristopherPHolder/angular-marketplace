import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  InvoiceRepositoryFake,
  invoiceMother,
} from '@marketplace/entities/invoice/testing';
import {
  ReceivablesSeed,
  provideReceivablesFakes,
} from '@marketplace/finance/receivables/testing';
import { OverdueInvoicesWidget } from '../overdue-invoices-widget/overdue-invoices-widget';

describe(OverdueInvoicesWidget, () => {
  it('shows no more than the market wants', async () => {
    mountOverdueInvoices({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(invoiceMother.list(4).map((one) => one.number))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountOverdueInvoices({ label: 'In a tab' });

    await screen.findAllByText(invoiceMother.list(1)[0].number);
    expect(
      screen.queryByRole('heading', { name: 'Overdue invoices' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountOverdueInvoices({
      seed: { invoices: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nobody is late');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountOverdueInvoices({ seed: { invoices: [] } });

    const words = await screen.findByText('Nobody is late');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountOverdueInvoices({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['table', 'compact-rows'])(
    'says what matters as “%s”',
    async (design) => {
      mountOverdueInvoices({ design });

      expect(
        (await screen.findAllByText(invoiceMother.list(1)[0].number)).length,
      ).toBeGreaterThan(0);
    },
  );

  function mountOverdueInvoices({
    seed = {
      invoices: invoiceMother.list(4, {
        status: 'overdue',
        dueAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ReceivablesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideReceivablesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(InvoiceRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(OverdueInvoicesWidget);
    return repository;
  }
});
