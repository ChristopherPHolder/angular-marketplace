import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  PaymentRepositoryFake,
  paymentMother,
} from '@marketplace/entities/payment/testing';
import {
  PurchaseCardsSeed,
  providePurchaseCardsFakes,
} from '@marketplace/procurement/purchase-cards/testing';
import { DeclinedPaymentsWidget } from '../declined-payments-widget/declined-payments-widget';

describe(DeclinedPaymentsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountDeclinedPayments({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [
      ...new Set(paymentMother.list(4).map((one) => one.reference)),
    ];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountDeclinedPayments({ label: 'In a tab' });

    await screen.findAllByText(paymentMother.list(1)[0].reference);
    expect(
      screen.queryByRole('heading', { name: 'Declined payments' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountDeclinedPayments({
      seed: { payments: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No card was declined');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountDeclinedPayments({ seed: { payments: [] } });

    const words = await screen.findByText('No card was declined');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountDeclinedPayments({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountDeclinedPayments();

    expect(
      (await screen.findAllByText(paymentMother.list(1)[0].reference)).length,
    ).toBeGreaterThan(0);
  });

  function mountDeclinedPayments({
    seed = {
      payments: paymentMother.list(4, {
        status: 'failed',
        createdAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: PurchaseCardsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        providePurchaseCardsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(PaymentRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(DeclinedPaymentsWidget);
    return repository;
  }
});
