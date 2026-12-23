import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { promotionTitle } from '@marketplace/entities/promotion/model';
import {
  promotionMother,
  providePromotionRepositoryFake,
  PromotionRepositoryFake,
} from '@marketplace/entities/promotion/testing';
import { PromotionsPage } from './promotions-page';

describe(PromotionsPage, () => {
  it('shows what there is', async () => {
    const one = promotionMother.build();
    TestBed.configureTestingModule({
      providers: [
        providePromotionRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(PromotionRepositoryFake).setPromotions([one]);
    TestBed.createComponent(PromotionsPage);

    expect(
      (await screen.findAllByText(promotionTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
