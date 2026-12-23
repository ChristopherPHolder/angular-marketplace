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
import { rateCardTitle } from '@marketplace/entities/rate-card/model';
import {
  rateCardMother,
  provideRateCardRepositoryFake,
  RateCardRepositoryFake,
} from '@marketplace/entities/rate-card/testing';
import { RateCardRecordPage } from './rate-card-record-page';

describe(RateCardRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = rateCardMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideRateCardRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(RateCardRepositoryFake).setRateCards([one]);
    TestBed.createComponent(RateCardRecordPage);

    expect(
      (await screen.findAllByText(rateCardTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
