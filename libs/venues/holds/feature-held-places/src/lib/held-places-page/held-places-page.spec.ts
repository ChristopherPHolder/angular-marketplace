import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlaceHold } from '@marketplace/entities/venue-event/model';
import {
  VenueEventRepositoryFake,
  venueEventMother,
} from '@marketplace/entities/venue-event/testing';
import { venueMother } from '@marketplace/entities/venue/testing';
import { EMPTY_HALL } from '@marketplace/toolkit/hall-plan';
import { provideVenuesFakes } from '@marketplace/venues/halls/testing';
import { PLAN_TEMPLATES } from '@marketplace/venues/halls/util';
import { HeldPlacesPage } from './held-places-page';

const BANQUET =
  PLAN_TEMPLATES.find(({ id }) => id === 'banquet')?.plan ?? EMPTY_HALL;
const DAY = 86_400_000;

describe(HeldPlacesPage, () => {
  it('adds up what is held, without what has ended', async () => {
    await openPage([
      createHold('Press', ['T1']),
      createHold('The band', ['T2'], -1),
    ]);

    await expect.poll(() => valueOf('Held right now')).toBe('8');
    expect(valueOf('What they would bring')).toContain('€320');
  });

  it('shows whom to ask', async () => {
    await openPage([
      createHold('Press', ['T1'], 20),
      createHold('The band', ['T2'], 1),
    ]);
    await screen.findByText('Press');

    await userEvent.click(screen.getByText('Ending soon'));

    await expect.poll(() => screen.queryByText('Press')).toBeNull();
    screen.getByText('The band');
  });

  it('releases a hold right here', async () => {
    const { getHolds } = await openPage([createHold('Press', ['T1'])]);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Release Press, Low Tide' }),
    );

    await expect.poll(getHolds).toEqual([]);
    await screen.findByText('Everybody can buy them again.');
  });

  const valueOf = (label: string) =>
    screen
      .queryByText(label)
      ?.parentElement?.textContent?.replace(label, '')
      .trim();

  const createHold = (
    name: string,
    places: readonly string[],
    days?: number,
  ): PlaceHold => ({
    id: name,
    name,
    reason: 'press',
    places,
    ...(days && { until: new Date(Date.now() + days * DAY).toISOString() }),
  });

  async function openPage(holds: readonly PlaceHold[]) {
    TestBed.configureTestingModule({
      providers: [
        provideVenuesFakes({
          venues: [
            venueMother.build({ id: 'demo:1', status: 'open', plan: BANQUET }),
          ],
          events: [
            venueEventMother.build({
              title: 'Low Tide',
              venueId: 'demo:1',
              status: 'on-sale',
              zones: [
                {
                  id: 'all',
                  name: 'All',
                  color: '1',
                  price: { amount: 40, currency: 'EUR' },
                  places: BANQUET.parts.map(({ id }) => id),
                },
              ],
              holds,
            }),
          ],
        }),
        provideRouter([{ path: '**', component: HeldPlacesPage }]),
      ],
    });
    await RouterTestingHarness.create('/');
    return {
      getHolds: () =>
        TestBed.inject(VenueEventRepositoryFake).getVenueEvents()[0].holds,
    };
  }
});
