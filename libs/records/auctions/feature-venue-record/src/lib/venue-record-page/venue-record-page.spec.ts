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
import { venueTitle } from '@marketplace/entities/venue/model';
import {
  venueMother,
  provideVenueRepositoryFake,
  VenueRepositoryFake,
} from '@marketplace/entities/venue/testing';
import { VenueRecordPage } from './venue-record-page';

describe(VenueRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = venueMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideVenueRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(VenueRepositoryFake).setVenues([one]);
    TestBed.createComponent(VenueRecordPage);

    expect(
      (await screen.findAllByText(venueTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
