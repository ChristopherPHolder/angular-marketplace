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
  PaymentTermsSeed,
  providePaymentTermsFakes,
} from '@marketplace/organization/payment-terms/testing';
import { CreditLeftWidget } from '../credit-left-widget/credit-left-widget';

describe(CreditLeftWidget, () => {
  it('adds up what counts', async () => {
    mountCreditLeft();
    const bar = await screen.findByRole('progressbar');

    await expect.poll(() => bar.getAttribute('aria-valuenow')).toBe('28');
  });

  it('disappears when there is nothing to show', async () => {
    mountCreditLeft({ seed: { invoices: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('There are no bills');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountCreditLeft({ seed: { invoices: [] } });

    const words = await screen.findByText('There are no bills');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountCreditLeft({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountCreditLeft({
    seed = {
      invoices: invoiceMother.list(4, {
        status: 'paid',
        total: { amount: 7, currency: 'EUR' },
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: PaymentTermsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        providePaymentTermsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(InvoiceRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(CreditLeftWidget);
    return repository;
  }
});
