import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { paymentTitle } from '@marketplace/entities/payment/model';
import {
  PaymentRepositoryFake,
  paymentMother,
} from '@marketplace/entities/payment/testing';
import {
  RefundsSeed,
  provideRefundsFakes,
} from '@marketplace/orders/refunds/testing';
import { RefundStatusWidget } from '../refund-status-widget/refund-status-widget';

const payment = paymentMother.build({ id: 'demo:1', status: 'refunded' });

describe(RefundStatusWidget, () => {
  it('says how far it is', async () => {
    mountRefundStatus();

    const way = within(await screen.findByRole('list', { name: 'Progress' }));
    const now = way.getByRole('listitem', { current: 'step' });
    expect(now.textContent).toContain('Refunded');
  });

  it('says what happens next', async () => {
    mountRefundStatus();

    expect(
      await screen.findByText(
        'We sent it. Banks take up to three days to show it.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  it('disappears when there is nothing to show', async () => {
    mountRefundStatus({ seed: { payments: [] } });

    const words = await screen.findByText('No money is on its way back to you');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountRefundStatus({
      seed: { payments: [] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText('No money is on its way back to you');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountRefundStatus({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountRefundStatus();

    expect(
      (await screen.findAllByText(paymentTitle(payment))).length,
    ).toBeGreaterThan(0);
  });

  function mountRefundStatus({
    seed = { payments: [payment] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: RefundsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRefundsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(PaymentRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(RefundStatusWidget);
    return repository;
  }
});
