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
import { promotionTitle } from '@marketplace/entities/promotion/model';
import {
  promotionMother,
  providePromotionRepositoryFake,
  PromotionRepositoryFake,
} from '@marketplace/entities/promotion/testing';
import { PromotionRecordPage } from './promotion-record-page';

describe(PromotionRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = promotionMother.build();
    TestBed.configureTestingModule({
      providers: [
        providePromotionRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(PromotionRepositoryFake).setPromotions([one]);
    TestBed.createComponent(PromotionRecordPage);

    expect(
      (await screen.findAllByText(promotionTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
