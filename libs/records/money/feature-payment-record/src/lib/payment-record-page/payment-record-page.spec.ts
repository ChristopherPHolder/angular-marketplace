import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { of } from 'rxjs';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { paymentTitle } from '@marketplace/entities/payment/model';
import {
  paymentMother,
  providePaymentRepositoryFake,
  PaymentRepositoryFake,
} from '@marketplace/entities/payment/testing';
import { PaymentRecordPage } from './payment-record-page';

describe(PaymentRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = paymentMother.build();
    TestBed.configureTestingModule({
      providers: [
        providePaymentRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(PaymentRepositoryFake).setPayments([one]);
    TestBed.createComponent(PaymentRecordPage);

    expect(
      (await screen.findAllByText(paymentTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
