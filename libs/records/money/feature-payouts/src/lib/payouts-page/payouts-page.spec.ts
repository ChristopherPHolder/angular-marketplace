import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { payoutTitle } from '@marketplace/entities/payout/model';
import {
  payoutMother,
  providePayoutRepositoryFake,
  PayoutRepositoryFake,
} from '@marketplace/entities/payout/testing';
import { PayoutsPage } from './payouts-page';

describe(PayoutsPage, () => {
  it('shows what there is', async () => {
    const one = payoutMother.build();
    TestBed.configureTestingModule({
      providers: [
        providePayoutRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(PayoutRepositoryFake).setPayouts([one]);
    TestBed.createComponent(PayoutsPage);

    expect(
      (await screen.findAllByText(payoutTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
