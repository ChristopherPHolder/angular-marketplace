import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { venueTitle } from '@marketplace/entities/venue/model';
import {
  venueMother,
  provideVenueRepositoryFake,
  VenueRepositoryFake,
} from '@marketplace/entities/venue/testing';
import { VenuesPage } from './venues-page';

describe(VenuesPage, () => {
  it('shows what there is', async () => {
    const one = venueMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideVenueRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(VenueRepositoryFake).setVenues([one]);
    TestBed.createComponent(VenuesPage);

    expect(
      (await screen.findAllByText(venueTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
