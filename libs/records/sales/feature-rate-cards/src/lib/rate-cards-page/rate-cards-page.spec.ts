import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { rateCardTitle } from '@marketplace/entities/rate-card/model';
import {
  rateCardMother,
  provideRateCardRepositoryFake,
  RateCardRepositoryFake,
} from '@marketplace/entities/rate-card/testing';
import { RateCardsPage } from './rate-cards-page';

describe(RateCardsPage, () => {
  it('shows what there is', async () => {
    const one = rateCardMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideRateCardRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(RateCardRepositoryFake).setRateCards([one]);
    TestBed.createComponent(RateCardsPage);

    expect(
      (await screen.findAllByText(rateCardTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
