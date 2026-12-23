import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  VenueEventRepositoryFake,
  venueEventMother,
} from '@marketplace/entities/venue-event/testing';
import { venueMother } from '@marketplace/entities/venue/testing';
import {
  VenuesSeed,
  provideVenuesFakes,
} from '@marketplace/venues/halls/testing';
import { PlanAnEventPage } from './plan-an-event-page';

const LOW_TIDE = venueEventMother.build({
  id: 'demo:1',
  title: 'Low Tide',
  venueId: 'demo:1',
  status: 'on-sale',
  doorsAt: undefined,
  startsAt: '2026-05-08T20:00:00.000Z',
  endsAt: '2026-05-08T22:00:00.000Z',
});

describe(PlanAnEventPage, () => {
  it('plans an event and goes on to it', async () => {
    const { getPlanned } = await openPage();

    await userEvent.type(
      await screen.findByLabelText(/^What it is called/),
      'Paper Lanterns',
    );
    await userEvent.click(screen.getByRole('radio', { name: /^Kiln Stage/ }));
    await userEvent.type(screen.getByLabelText(/^Day/), '2026-06-12');
    await userEvent.click(screen.getByRole('button', { name: 'Plan it' }));

    await expect.poll(getPlanned).toMatchObject({
      title: 'Paper Lanterns',
      status: 'draft',
      venueId: 'demo:1',
      startsAt: '2026-06-12T20:00:00.000Z',
      zones: [],
    });
    await expect
      .poll(() => decodeURIComponent(TestBed.inject(Router).url))
      .toContain('venues/events/event-page/demo:new-1');
  });

  it('takes the prices along to another evening', async () => {
    const { getPlanned } = await openPage('/?like=demo:1');
    await screen.findByText(/It starts with everything “Low Tide” has/);

    await userEvent.type(screen.getByLabelText(/^Day/), '2026-05-09');
    await userEvent.click(screen.getByRole('button', { name: 'Plan it' }));

    await expect.poll(getPlanned).toMatchObject({
      title: 'Low Tide',
      zones: LOW_TIDE.zones,
      startsAt: '2026-05-09T20:00:00.000Z',
    });
  });

  it('warns while somebody types that the hall is taken', async () => {
    await openPage('/?like=demo:1');

    await userEvent.type(await screen.findByLabelText(/^Day/), '2026-05-08');

    await screen.findByText(/“Low Tide” is in this hall/);
  });

  it('needs the right to plan', async () => {
    await openPage('/', { permissions: ['venues.events.view'] });

    await screen.findByText('Planning an event takes another role.');
    expect(screen.queryByRole('button', { name: 'Plan it' })).toBeNull();
  });

  async function openPage(address = '/', seed: VenuesSeed = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideVenuesFakes({
          venues: [
            venueMother.build({
              id: 'demo:1',
              name: 'Kiln Stage',
              status: 'open',
            }),
          ],
          events: [LOW_TIDE],
          ...seed,
        }),
        provideRouter([
          { path: '', component: PlanAnEventPage },
          { path: '**', children: [] },
        ]),
      ],
    });
    await RouterTestingHarness.create(address);
    return {
      getPlanned: () =>
        TestBed.inject(VenueEventRepositoryFake)
          .getVenueEvents()
          .find(({ id }) => id.startsWith('demo:new')),
    };
  }
});
