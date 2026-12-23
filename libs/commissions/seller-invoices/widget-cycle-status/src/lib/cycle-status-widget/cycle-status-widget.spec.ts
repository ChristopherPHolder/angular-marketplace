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
import { CycleStatusWidget } from '../cycle-status-widget/cycle-status-widget';

describe(CycleStatusWidget, () => {
  it('adds up what counts', async () => {
    mountCycleStatus();
    const bar = await screen.findByRole('progressbar');

    await expect.poll(() => bar.getAttribute('aria-valuenow')).toBe('4');
  });

  it('disappears when there is nothing to show', async () => {
    mountCycleStatus({
      seed: { invoices: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No invoices this cycle');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountCycleStatus({ seed: { invoices: [] } });

    const words = await screen.findByText('No invoices this cycle');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountCycleStatus({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountCycleStatus({
    seed = { invoices: invoiceMother.list(4, { status: 'paid' }) },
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
    TestBed.createComponent(CycleStatusWidget);
    return repository;
  }
});
