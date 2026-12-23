import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideWidget } from '@marketplace/core/widgets/util';
import { VenueEvent } from '@marketplace/entities/venue-event/model';
import { venueEventMother } from '@marketplace/entities/venue-event/testing';
import { provideVenuesFakes } from '@marketplace/venues/halls/testing';
import { PlacesLeftWidget } from './places-left-widget';

describe(PlacesLeftWidget, () => {
  it('says how many places are left for what is on sale', async () => {
    mountWidget([
      createEvent({ id: 'demo:1', title: 'Low Tide', sold: 150 }),
      createEvent({ id: 'demo:2', title: 'Full', sold: 160 }),
      createEvent({ id: 'demo:3', title: 'Not yet', status: 'draft' }),
    ]);

    await screen.findByText('10 left');
    screen.getByText('Nothing left');
    expect(screen.queryByText('Not yet')).toBeNull();
  });

  it('is empty when nothing is on sale', async () => {
    const page = mountWidget([createEvent({ status: 'draft' })]);

    await page.whenStable();

    expect(page.nativeElement.textContent.trim()).toBe('');
  });

  function createEvent(changes: Partial<VenueEvent>): VenueEvent {
    return venueEventMother.build({
      status: 'on-sale',
      capacity: 160,
      ...changes,
    });
  }

  function mountWidget(events: readonly VenueEvent[]) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ options: {} }),
        provideVenuesFakes({ events }),
        provideRouter([]),
      ],
    });
    return TestBed.createComponent(PlacesLeftWidget);
  }
});
