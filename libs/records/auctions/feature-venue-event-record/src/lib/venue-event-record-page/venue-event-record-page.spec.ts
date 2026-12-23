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
import { venueEventTitle } from '@marketplace/entities/venue-event/model';
import {
  venueEventMother,
  provideVenueEventRepositoryFake,
  VenueEventRepositoryFake,
} from '@marketplace/entities/venue-event/testing';
import { VenueEventRecordPage } from './venue-event-record-page';

describe(VenueEventRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = venueEventMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideVenueEventRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(VenueEventRepositoryFake).setVenueEvents([one]);
    TestBed.createComponent(VenueEventRecordPage);

    expect(
      (await screen.findAllByText(venueEventTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
