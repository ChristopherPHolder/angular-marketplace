import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { paymentTitle } from '@marketplace/entities/payment/model';
import {
  PaymentRepositoryFake,
  paymentMother,
} from '@marketplace/entities/payment/testing';
import {
  PaymentApprovalsSeed,
  providePaymentApprovalsFakes,
} from '@marketplace/treasury/payment-approvals/testing';
import { CutOffTimeWidget } from '../cut-off-time-widget/cut-off-time-widget';

const payment = paymentMother.build({ id: 'demo:1', status: 'pending' });

describe(CutOffTimeWidget, () => {
  it('leads to all about it', async () => {
    mountCutOffTime();

    const link = await screen.findByRole('link', {
      name: 'Open next to sign off',
    });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/treasury/payment-approvals');
  });

  it('disappears when there is nothing to show', async () => {
    mountCutOffTime({ seed: { payments: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('Nothing waits');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountCutOffTime({ seed: { payments: [] } });

    const words = await screen.findByText('Nothing waits');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountCutOffTime({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountCutOffTime();

    expect(
      (await screen.findAllByText(paymentTitle(payment))).length,
    ).toBeGreaterThan(0);
  });

  function mountCutOffTime({
    seed = { payments: [payment] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: PaymentApprovalsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        providePaymentApprovalsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(PaymentRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(CutOffTimeWidget);
    return repository;
  }
});
