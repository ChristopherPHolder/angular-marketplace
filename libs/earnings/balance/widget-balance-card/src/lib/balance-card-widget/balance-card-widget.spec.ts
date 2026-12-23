import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  BalanceSeed,
  provideBalanceFakes,
} from '@marketplace/earnings/balance/testing';
import { paymentMother } from '@marketplace/entities/payment/testing';
import { BalanceCardWidget } from '../balance-card-widget/balance-card-widget';

describe(BalanceCardWidget, () => {
  it('counts what there is', async () => {
    mountBalanceCard();
    const label = await screen.findByText('Paid to you');

    await expect
      .poll(() => label.closest('ds-stat')?.textContent)
      .toContain('120');
  });

  function mountBalanceCard({
    seed = {
      payments: paymentMother.list(3, {
        status: 'paid',
        amount: { amount: 40, currency: 'EUR' },
      }),
    },
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: BalanceSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideBalanceFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(BalanceCardWidget);
  }
});
