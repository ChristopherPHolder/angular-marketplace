import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { listingMother } from '@marketplace/entities/listing/testing';
import { PaymentRepositoryFake } from '@marketplace/entities/payment/testing';
import { providePaymentsFakes } from '@marketplace/purchase/payments/testing';
import { DepositWidget } from '../deposit-widget/deposit-widget';

const listing = listingMother.build({
  id: 'demo:1',
  price: { amount: 900, currency: 'EUR' },
});

describe(DepositWidget, () => {
  it('does it, and says so', async () => {
    mountDeposit();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Pay a deposit' }),
    );

    expect(
      await screen.findByRole('button', { name: 'It is yours for seven days' }),
    ).toBeInstanceOf(HTMLElement);
    expect(TestBed.inject(PaymentRepositoryFake).all()).toMatchObject([
      { purpose: 'deposit', amount: { amount: 90 } },
    ]);
  });

  it('needs a page that is about one', async () => {
    mountDeposit({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  function mountDeposit(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        providePaymentsFakes({ payments: [], listings: [listing] }),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(DepositWidget);
  }
});
