import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { venueEventTitle } from '@marketplace/entities/venue-event/model';
import {
  venueEventMother,
  provideVenueEventRepositoryFake,
  VenueEventRepositoryFake,
} from '@marketplace/entities/venue-event/testing';
import { VenueEventsPage } from './venue-events-page';

describe(VenueEventsPage, () => {
  it('shows what there is', async () => {
    const one = venueEventMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideVenueEventRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(VenueEventRepositoryFake).setVenueEvents([one]);
    TestBed.createComponent(VenueEventsPage);

    expect(
      (await screen.findAllByText(venueEventTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
