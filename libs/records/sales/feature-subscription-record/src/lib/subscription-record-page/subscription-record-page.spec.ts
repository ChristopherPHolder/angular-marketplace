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
import { subscriptionTitle } from '@marketplace/entities/subscription/model';
import {
  subscriptionMother,
  provideSubscriptionRepositoryFake,
  SubscriptionRepositoryFake,
} from '@marketplace/entities/subscription/testing';
import { SubscriptionRecordPage } from './subscription-record-page';

describe(SubscriptionRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = subscriptionMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideSubscriptionRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(SubscriptionRepositoryFake).setSubscriptions([one]);
    TestBed.createComponent(SubscriptionRecordPage);

    expect(
      (await screen.findAllByText(subscriptionTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
