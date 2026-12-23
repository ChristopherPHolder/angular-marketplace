import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { VenueEvent } from '@marketplace/entities/venue-event/model';
import { venueEventMother } from '@marketplace/entities/venue-event/testing';
import {
  VenuesSeed,
  provideVenuesFakes,
} from '@marketplace/venues/halls/testing';
import { EventsPage } from './events-page';

describe(EventsPage, () => {
  it('starts with what is still to come', async () => {
    await openPage([
      createEvent({ id: 'demo:1', title: 'Low Tide', status: 'on-sale' }),
      createEvent({ id: 'demo:2', title: 'Old Songs', status: 'over' }),
    ]);

    await screen.findByRole('link', { name: 'Low Tide' });
    expect(screen.queryByRole('link', { name: 'Old Songs' })).toBeNull();
  });

  it('shows what is over', async () => {
    await openPage([
      createEvent({ id: 'demo:2', title: 'Old Songs', status: 'over' }),
    ]);

    await userEvent.click(await screen.findByText('Past'));

    await screen.findByRole('link', { name: 'Old Songs' });
  });

  it('points out two things in one hall at the same time', async () => {
    await openPage([
      createEvent({ id: 'demo:1' }),
      createEvent({ id: 'demo:2' }),
      createEvent({ id: 'demo:3', venueId: 'demo:2' }),
    ]);

    expect(
      await screen.findAllByText('Something else is in the hall then'),
    ).toHaveLength(2);
  });

  it('goes through the months', async () => {
    await openPage(
      [
        createEvent({ title: 'Low Tide' }),
        createEvent({
          id: 'demo:2',
          title: 'Paper Lanterns',
          startsAt: '2026-06-12T20:00:00.000Z',
        }),
      ],
      '/?view=month&month=2026-05',
    );
    await screen.findByRole('heading', { name: 'May 2026' });
    await screen.findByRole('link', { name: /Low Tide/ });

    await userEvent.click(screen.getByRole('button', { name: 'Next month' }));

    await screen.findByRole('link', { name: /Paper Lanterns/ });
    const table = screen.getByRole('table');
    expect(within(table).queryByRole('link', { name: /Low Tide/ })).toBeNull();
  });

  it('plans nothing without the right to', async () => {
    await openPage([createEvent({ title: 'Low Tide' })], '/', {
      permissions: ['venues.events.view'],
    });

    await screen.findByRole('link', { name: 'Low Tide' });
    expect(screen.queryByRole('link', { name: 'Plan an event' })).toBeNull();
  });

  function createEvent(changes: Partial<VenueEvent>): VenueEvent {
    return venueEventMother.build({
      status: 'announced',
      venueId: 'demo:1',
      doorsAt: undefined,
      startsAt: '2026-05-08T20:00:00.000Z',
      endsAt: '2026-05-08T22:00:00.000Z',
      ...changes,
    });
  }

  async function openPage(
    events: readonly VenueEvent[],
    address = '/',
    seed: VenuesSeed = {},
  ): Promise<void> {
    TestBed.configureTestingModule({
      providers: [
        provideVenuesFakes({ events, ...seed }),
        provideRouter([{ path: '**', component: EventsPage }]),
      ],
    });
    await RouterTestingHarness.create(address);
  }
});
