import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { subscriptionTitle } from '@marketplace/entities/subscription/model';
import {
  subscriptionMother,
  provideSubscriptionRepositoryFake,
  SubscriptionRepositoryFake,
} from '@marketplace/entities/subscription/testing';
import { SubscriptionsPage } from './subscriptions-page';

describe(SubscriptionsPage, () => {
  it('shows what there is', async () => {
    const one = subscriptionMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideSubscriptionRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(SubscriptionRepositoryFake).setSubscriptions([one]);
    TestBed.createComponent(SubscriptionsPage);

    expect(
      (await screen.findAllByText(subscriptionTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
