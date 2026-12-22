import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { listingMother } from '@marketplace/entities/listing/testing';
import { PaymentRepositoryFake } from '@marketplace/entities/payment/testing';
import {
  PaymentsSeed,
  providePaymentsFakes,
} from '@marketplace/purchase/payments/testing';
import { DepositOptions } from '../deposit-options';
import { DepositSettings } from '../deposit-settings/deposit-settings';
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
    expect(TestBed.inject(PaymentRepositoryFake).getPayments()).toMatchObject([
      { purpose: 'deposit', amount: { amount: 90 } },
    ]);
  });

  it('needs a page that is about one', async () => {
    mountDeposit({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('says what matters', async () => {
    mountDeposit();

    expect(
      (await screen.findAllByRole('button', { name: 'Pay a deposit' })).length,
    ).toBeGreaterThan(0);
  });

  it('hands over what was changed in the studio', async () => {
    const optionsChange = mountSettings({});

    await fillInForm({ Heading: 'Something of our own' });
    await userEvent.click(
      screen.getByRole('button', { name: 'Use these settings' }),
    );

    await expect
      .poll(() => optionsChange.mock.lastCall?.[0])
      .toMatchObject({ title: 'Something of our own' });
  });

  function mountDeposit({
    seed = { payments: [], listings: [listing] },
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: PaymentsSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        providePaymentsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(DepositWidget);
  }

  function mountSettings(options: Partial<DepositOptions>) {
    const optionsChange = vi.fn<(options: Partial<DepositOptions>) => void>();
    TestBed.createComponent(DepositSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
