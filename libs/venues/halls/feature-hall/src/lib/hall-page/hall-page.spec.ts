import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import { venueEventMother } from '@marketplace/entities/venue-event/testing';
import { Venue } from '@marketplace/entities/venue/model';
import {
  VenueRepositoryFake,
  venueMother,
} from '@marketplace/entities/venue/testing';
import { EMPTY_HALL } from '@marketplace/toolkit/hall-plan';
import {
  VenuesSeed,
  provideVenuesFakes,
} from '@marketplace/venues/halls/testing';
import { PLAN_TEMPLATES } from '@marketplace/venues/halls/util';
import { HallPage } from './hall-page';

const CONFERENCE =
  PLAN_TEMPLATES.find(({ id }) => id === 'conference')?.plan ?? EMPTY_HALL;

describe(HallPage, () => {
  it('shows what people see from a seat', async () => {
    openPage({ plan: CONFERENCE });
    const plan = await screen.findByRole('listbox', {
      name: 'The hall from above',
    });

    plan.focus();
    await userEvent.keyboard('{Enter}');

    await screen.findByRole('img', { name: /^What you see from Hall, row 1/ });
    await screen.findByText(/m to the middle of the stage/);
  });

  it('opens a hall once its plan is fine', async () => {
    const { getVenue } = openPage({ plan: CONFERENCE, status: 'draft' });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Open it for events' }),
    );

    await expect.poll(() => getVenue().status).toBe('open');
    await screen.findByRole('button', { name: 'Close it' });
  });

  it('can’t open a hall nobody can sit in', async () => {
    openPage({ plan: EMPTY_HALL, status: 'draft' });

    await screen.findByText('There is nowhere to sit or stand yet');
    expect(
      screen.getByRole<HTMLButtonElement>('button', {
        name: 'Open it for events',
      }).disabled,
    ).toBe(true);
  });

  it('asks before it closes a hall with events to come', async () => {
    const { getVenue } = openPage(
      { status: 'open', plan: CONFERENCE },
      {
        events: [
          venueEventMother.build({
            venueId: 'demo:1',
            title: 'Paper Lanterns',
            status: 'on-sale',
          }),
        ],
      },
    );
    await screen.findByText('Paper Lanterns');

    await userEvent.click(screen.getByRole('button', { name: 'Close it' }));
    const dialog = await screen.findByRole('dialog', {
      name: 'Close this hall?',
    });
    expect(getVenue().status).toBe('open');
    await userEvent.click(
      within(dialog).getByRole('button', { name: 'Close it' }),
    );

    await expect.poll(() => getVenue().status).toBe('closed');
  });

  it('keeps one line for each room', async () => {
    const { getVenue } = openPage({ rooms: ['Foyer'], access: [] });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Change these words' }),
    );

    await userEvent.type(
      await screen.findByLabelText(/^Other rooms/),
      '\nGreen room\n\n',
    );
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));

    await expect.poll(() => getVenue().rooms).toEqual(['Foyer', 'Green room']);
  });

  it('only looks without the right to change it', async () => {
    openPage({ name: 'Kiln Stage' }, { permissions: ['venues.halls.view'] });

    await screen.findByRole('heading', { level: 1, name: 'Kiln Stage' });
    expect(screen.queryByRole('link', { name: 'Change the plan' })).toBeNull();
    expect(
      screen.queryByRole('button', { name: 'Change these words' }),
    ).toBeNull();
  });

  it('says so when it is gone', async () => {
    openPage({ id: 'demo:9' });

    await screen.findByText('This isn’t here any more');
  });

  function openPage(changes: Partial<Venue>, seed: VenuesSeed = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideVenuesFakes({
          venues: [venueMother.build({ id: 'demo:1', ...changes })],
          events: [],
          ...seed,
        }),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: 'demo:1' })) },
        },
      ],
    });
    TestBed.createComponent(HallPage);
    return {
      getVenue: () => TestBed.inject(VenueRepositoryFake).getVenues()[0],
    };
  }
});
