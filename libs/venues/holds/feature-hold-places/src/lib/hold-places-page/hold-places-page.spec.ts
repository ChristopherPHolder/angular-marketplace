import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import { VenueEvent } from '@marketplace/entities/venue-event/model';
import {
  VenueEventRepositoryFake,
  venueEventMother,
} from '@marketplace/entities/venue-event/testing';
import { venueMother } from '@marketplace/entities/venue/testing';
import { EMPTY_HALL } from '@marketplace/toolkit/hall-plan';
import {
  VenuesSeed,
  provideVenuesFakes,
} from '@marketplace/venues/halls/testing';
import { PLAN_TEMPLATES } from '@marketplace/venues/halls/util';
import { HoldPlacesPage } from './hold-places-page';

const BANQUET =
  PLAN_TEMPLATES.find(({ id }) => id === 'banquet')?.plan ?? EMPTY_HALL;
const PRESS = {
  id: 'hold-1',
  name: 'Press',
  reason: 'press',
  places: ['T1'],
} as const;

describe(HoldPlacesPage, () => {
  it('keeps chosen places for somebody', async () => {
    const { getHolds } = openPage({ holds: [] });
    await chooseFirstTable();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Hold them' }),
    );
    const dialog = await screen.findByRole('dialog', {
      name: 'Who are they for?',
    });
    await userEvent.type(
      await within(dialog).findByLabelText(/^For whom/),
      'The band',
    );
    await userEvent.type(
      within(dialog).getByLabelText(/^Until when/),
      '2030-05-08',
    );
    await userEvent.click(
      within(dialog).getByRole('button', { name: 'Hold them' }),
    );

    await expect.poll(getHolds).toMatchObject([
      {
        name: 'The band',
        reason: 'guests',
        until: '2030-05-08T23:59:00.000Z',
      },
    ]);
    await screen.findByText('They are held.');
  });

  it('gives everything back to everybody', async () => {
    const { getHolds } = openPage({ holds: [PRESS] });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Release Press' }),
    );

    await expect.poll(getHolds).toEqual([]);
    await screen.findByText('Nothing is held. Everybody can buy every place.');
  });

  it('gives back only a few of them', async () => {
    const { getHolds } = openPage({ holds: [PRESS] });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Choose the places of Press' }),
    );
    await screen.findByText('8 chosen');
    const plan = screen.getByRole('listbox', {
      name: 'The hall and its held places',
    });
    plan.focus();
    await userEvent.keyboard('{Enter}');
    await screen.findByText('7 chosen');

    await userEvent.click(screen.getByRole('button', { name: 'Release' }));

    await expect.poll(() => getHolds()?.[0].places).toHaveLength(1);
  });

  it('changes until when, and nothing about the places', async () => {
    const { getHolds } = openPage({ holds: [PRESS] });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Change Press' }),
    );
    const dialog = await screen.findByRole('dialog', { name: 'Press' });

    await userEvent.type(
      await within(dialog).findByLabelText(/^Until when/),
      '2030-05-08',
    );
    await userEvent.click(within(dialog).getByRole('button', { name: 'Save' }));

    await expect
      .poll(getHolds)
      .toEqual([{ ...PRESS, until: '2030-05-08T23:59:00.000Z' }]);
  });

  it('only looks without the right to hold', async () => {
    openPage({ holds: [PRESS] }, { permissions: ['venues.holds.view'] });
    await chooseFirstTable();

    await screen.findByText(/Changing it takes another role/);
    expect(screen.queryByRole('button', { name: 'Hold them' })).toBeNull();
    expect(screen.queryByRole('button', { name: 'Release Press' })).toBeNull();
  });

  async function chooseFirstTable(): Promise<void> {
    (
      await screen.findByRole('listbox', {
        name: 'The hall and its held places',
      })
    ).focus();
    await userEvent.keyboard('{Enter}');
  }

  function openPage(changes: Partial<VenueEvent>, seed: VenuesSeed = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideVenuesFakes({
          venues: [venueMother.build({ id: 'demo:1', plan: BANQUET })],
          events: [
            venueEventMother.build({
              id: 'demo:1',
              venueId: 'demo:1',
              unavailable: [],
              ...changes,
            }),
          ],
          ...seed,
        }),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: 'demo:1' })) },
        },
      ],
    });
    TestBed.createComponent(HoldPlacesPage);
    return {
      getHolds: () =>
        TestBed.inject(VenueEventRepositoryFake).getVenueEvents()[0].holds,
    };
  }
});
