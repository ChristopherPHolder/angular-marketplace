import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  InvoiceRepositoryFake,
  invoiceMother,
} from '@marketplace/entities/invoice/testing';
import {
  BillingRunsSeed,
  provideBillingRunsFakes,
} from '@marketplace/recurring/billing-runs/testing';
import { InvoicesHeldWidget } from '../invoices-held-widget/invoices-held-widget';

describe(InvoicesHeldWidget, () => {
  it('shows no more than the market wants', async () => {
    mountInvoicesHeld({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(invoiceMother.list(4).map((one) => one.number))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountInvoicesHeld({ label: 'In a tab' });

    await screen.findAllByText(invoiceMother.list(1)[0].number);
    expect(
      screen.queryByRole('heading', { name: 'Bills held back' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountInvoicesHeld({
      seed: { invoices: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No bill is held');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountInvoicesHeld({ seed: { invoices: [] } });

    const words = await screen.findByText('No bill is held');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountInvoicesHeld({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountInvoicesHeld();

    expect(
      (await screen.findAllByText(invoiceMother.list(1)[0].number)).length,
    ).toBeGreaterThan(0);
  });

  function mountInvoicesHeld({
    seed = {
      invoices: invoiceMother.list(4, {
        status: 'draft',
        issuedAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: BillingRunsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideBillingRunsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(InvoiceRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(InvoicesHeldWidget);
    return repository;
  }
});
