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
import { payoutTitle } from '@marketplace/entities/payout/model';
import {
  payoutMother,
  providePayoutRepositoryFake,
  PayoutRepositoryFake,
} from '@marketplace/entities/payout/testing';
import { PayoutRecordPage } from './payout-record-page';

describe(PayoutRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = payoutMother.build();
    TestBed.configureTestingModule({
      providers: [
        providePayoutRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(PayoutRepositoryFake).setPayouts([one]);
    TestBed.createComponent(PayoutRecordPage);

    expect(
      (await screen.findAllByText(payoutTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
