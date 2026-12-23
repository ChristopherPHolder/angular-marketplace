import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { offerTitle } from '@marketplace/entities/offer/model';
import {
  offerMother,
  provideOfferRepositoryFake,
  OfferRepositoryFake,
} from '@marketplace/entities/offer/testing';
import { OffersPage } from './offers-page';

describe(OffersPage, () => {
  it('shows what there is', async () => {
    const one = offerMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideOfferRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(OfferRepositoryFake).setOffers([one]);
    TestBed.createComponent(OffersPage);

    expect(
      (await screen.findAllByText(offerTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
