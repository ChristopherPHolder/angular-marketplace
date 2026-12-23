import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { paymentTitle } from '@marketplace/entities/payment/model';
import {
  paymentMother,
  providePaymentRepositoryFake,
  PaymentRepositoryFake,
} from '@marketplace/entities/payment/testing';
import { PaymentsPage } from './payments-page';

describe(PaymentsPage, () => {
  it('shows what there is', async () => {
    const one = paymentMother.build();
    TestBed.configureTestingModule({
      providers: [
        providePaymentRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(PaymentRepositoryFake).setPayments([one]);
    TestBed.createComponent(PaymentsPage);

    expect(
      (await screen.findAllByText(paymentTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
