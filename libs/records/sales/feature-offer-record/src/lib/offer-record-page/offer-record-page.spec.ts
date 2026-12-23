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
import { offerTitle } from '@marketplace/entities/offer/model';
import {
  offerMother,
  provideOfferRepositoryFake,
  OfferRepositoryFake,
} from '@marketplace/entities/offer/testing';
import { OfferRecordPage } from './offer-record-page';

describe(OfferRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = offerMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideOfferRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(OfferRepositoryFake).setOffers([one]);
    TestBed.createComponent(OfferRecordPage);

    expect(
      (await screen.findAllByText(offerTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
