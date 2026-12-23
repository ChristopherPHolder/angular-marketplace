import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import { ticketMother } from '@marketplace/entities/ticket/testing';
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
import { EventPagePage } from './event-page-page';

const BANQUET =
  PLAN_TEMPLATES.find(({ id }) => id === 'banquet')?.plan ?? EMPTY_HALL;
const DAY = 86_400_000;

describe(EventPagePage, () => {
  it('shows how it sells', async () => {
    openPage(
      { sold: 2, capacity: 160 },
      {
        tickets: ticketMother.list(2, {
          eventId: 'demo:1',
          status: 'valid',
          bookedAt: inDays(-1),
        }),
      },
    );

    await screen.findByText('2 of 160');
    const label = await screen.findByText('In the last seven days');
    await expect.poll(() => label.parentElement?.textContent).toContain('2');
    await screen.findByRole('meter', { name: 'Tables' });
  });

  it('announces it once it has prices', async () => {
    const { getEvent } = openPage({ status: 'draft' });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Announce it' }),
    );

    await expect.poll(() => getEvent().status).toBe('announced');
  });

  it('can’t sell anything without prices, and says where to set them', async () => {
    openPage({ status: 'draft', zones: [] });

    const link = await screen.findByRole('link', {
      name: 'Set the prices. Nothing can be sold without them.',
    });
    expect(link.getAttribute('href')).toContain(
      'price-plans/price-plan-editor/demo:1',
    );
    expect(
      screen.getByRole<HTMLButtonElement>('button', { name: 'Sell tickets' })
        .disabled,
    ).toBe(true);
  });

  it('asks before it calls an event off', async () => {
    const { getEvent } = openPage({ status: 'on-sale' });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Call it off' }),
    );
    const dialog = await screen.findByRole('dialog', {
      name: 'Call this event off?',
    });
    expect(getEvent().status).toBe('on-sale');
    await userEvent.click(
      within(dialog).getByRole('button', { name: 'Call it off' }),
    );

    await expect.poll(() => getEvent().status).toBe('cancelled');
  });

  it('can’t close an evening that is still to come', async () => {
    openPage({ status: 'on-sale' });

    await screen.findByRole('button', { name: 'Stop selling for now' });
    expect(screen.queryByRole('button', { name: 'It is over' })).toBeNull();
  });

  it('keeps what somebody changes', async () => {
    const { getEvent } = openPage({ title: 'Low Tide' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Change' }),
    );

    const title = await screen.findByLabelText(/^What it is called/);
    await userEvent.clear(title);
    await userEvent.type(title, 'High Tide');
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));

    await expect.poll(() => getEvent().title).toBe('High Tide');
    await screen.findByRole('heading', { level: 1, name: 'High Tide' });
  });

  it('only looks without the right to change it', async () => {
    openPage({ title: 'Low Tide' }, { permissions: ['venues.events.view'] });

    await screen.findByRole('heading', { level: 1, name: 'Low Tide' });
    expect(screen.queryByRole('button', { name: 'Change' })).toBeNull();
    expect(screen.queryByRole('button', { name: 'Call it off' })).toBeNull();
    expect(screen.queryByRole('link', { name: 'Prices' })).toBeNull();
  });

  it('says so when it is gone', async () => {
    openPage({ id: 'demo:9' });

    await screen.findByText('This isn’t here any more');
  });

  function inDays(days: number): string {
    return new Date(Date.now() + days * DAY).toISOString();
  }

  function openPage(changes: Partial<VenueEvent>, seed: VenuesSeed = {}) {
    const event = venueEventMother.build({
      id: 'demo:1',
      venueId: 'demo:1',
      doorsAt: undefined,
      startsAt: inDays(60),
      endsAt: inDays(60.1),
      zones: [
        {
          id: 'tables',
          name: 'Tables',
          color: '1',
          price: { amount: 40, currency: 'EUR' },
          places: BANQUET.parts.map(({ id }) => id),
        },
      ],
      ...changes,
    });
    TestBed.configureTestingModule({
      providers: [
        provideVenuesFakes({
          venues: [
            venueMother.build({ id: 'demo:1', status: 'open', plan: BANQUET }),
          ],
          events: [event],
          ...seed,
        }),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: 'demo:1' })) },
        },
      ],
    });
    TestBed.createComponent(EventPagePage);
    return {
      getEvent: () =>
        TestBed.inject(VenueEventRepositoryFake).getVenueEvents()[0],
    };
  }
});
