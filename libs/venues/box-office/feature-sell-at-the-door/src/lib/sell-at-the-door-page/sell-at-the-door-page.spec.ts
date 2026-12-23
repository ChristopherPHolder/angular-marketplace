import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import { PlaceHoldsFake } from '@marketplace/entities/ticket/testing';
import { VenueEvent } from '@marketplace/entities/venue-event/model';
import { venueEventMother } from '@marketplace/entities/venue-event/testing';
import { venueMother } from '@marketplace/entities/venue/testing';
import { EMPTY_HALL, HallPlan } from '@marketplace/toolkit/hall-plan';
import { provideVenuesFakes } from '@marketplace/venues/halls/testing';
import { SellAtTheDoorPage } from './sell-at-the-door-page';

const PLAN: HallPlan = {
  ...EMPTY_HALL,
  parts: [
    {
      id: 'A',
      name: 'Stalls',
      kind: 'rows',
      at: { x: 15, y: 10 },
      rows: [{ name: '1', seats: 2 }],
    },
  ],
};
const euros = (amount: number) => ({ amount, currency: 'EUR' });

describe(SellAtTheDoorPage, () => {
  it('finds the best places, takes cash and hands over the tickets', async () => {
    openPage();

    await press('Find places');
    await screen.findByText('Stalls, row 1, seat 1');
    await press('Take the money');
    await userEvent.click(await screen.findByRole('radio', { name: 'Cash' }));
    await press('It is paid');

    await screen.findByText('Sold: 2');
    await press('Next customer');
    await screen.findByText(/^Press places on the plan/);
  });

  it('asks the server for the reduced price', async () => {
    const { holds } = openPage();

    await press('Find places');
    await screen.findByText('Of them reduced');
    await userEvent.click(screen.getAllByRole('button', { name: 'More' })[1]);
    await press('Take the money');

    await screen.findByText('Reduced tickets: 1. Ask for proof.');
    expect(holds.requests).toMatchObject([
      { places: ['A/1/1', 'A/1/2'], reduced: ['A/1/1'] },
    ]);
  });

  it('keeps the other places when somebody was faster', async () => {
    const { holds } = openPage();
    holds.take('A/1/2');

    await press('Find places');
    await press('Take the money');

    await screen.findByText(
      'Somebody was faster. Choose other places for those.',
    );
    await screen.findByText('Stalls, row 1, seat 1');
    expect(screen.queryByText('Stalls, row 1, seat 2')).toBeNull();
  });

  it('gives the places back when somebody goes away without paying', async () => {
    const { holds, close } = openPage();
    await press('Find places');
    await press('Take the money');
    await screen.findByRole('button', { name: 'It is paid' });
    expect(holds.isHeld('A/1/1')).toBe(true);

    close();

    await expect.poll(() => holds.isHeld('A/1/1')).toBe(false);
  });

  it('sells nothing that is not on sale', async () => {
    openPage({ status: 'paused' });

    await screen.findByText('Nobody can buy tickets for this right now.');
    expect(screen.queryByRole('button', { name: 'Find places' })).toBeNull();
  });
});

const press = async (name: string) =>
  userEvent.click(await screen.findByRole('button', { name }));

function openPage(changes: Partial<VenueEvent> = {}) {
  const event = venueEventMother.build({
    id: 'demo:1',
    venueId: 'demo:1',
    status: 'on-sale',
    startsAt: '2090-05-08T20:00:00.000Z',
    endsAt: '2090-05-08T22:00:00.000Z',
    ticketsEach: 8,
    zones: [
      {
        id: 'all',
        name: 'Seats',
        color: '1',
        price: euros(40),
        reduced: euros(28),
        places: ['A'],
      },
    ],
    unavailable: [],
    left: [],
    ...changes,
  });
  TestBed.configureTestingModule({
    providers: [
      provideVenuesFakes({
        events: [event],
        venues: [venueMother.build({ id: 'demo:1', plan: PLAN })],
      }),
      provideRouter([]),
      {
        provide: ActivatedRoute,
        useValue: { paramMap: of(convertToParamMap({ id: 'demo:1' })) },
      },
    ],
  });
  const fixture = TestBed.createComponent(SellAtTheDoorPage);
  return {
    holds: TestBed.inject(PlaceHoldsFake),
    close: () => fixture.destroy(),
  };
}
