import { TestBed } from '@angular/core/testing';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  TicketRepositoryFake,
  ticketMother,
} from '@marketplace/entities/ticket/testing';
import { venueEventMother } from '@marketplace/entities/venue-event/testing';
import {
  VenuesSeed,
  provideVenuesFakes,
} from '@marketplace/venues/halls/testing';
import { BoxOfficePage } from './box-office-page';

const now = new Date().toISOString();
const SOLD = ticketMother.build({
  id: 'demo:1',
  number: 'T-1',
  status: 'valid',
  channel: 'door',
  desk: 'Main desk',
  paidWith: 'cash',
  price: { amount: 40, currency: 'EUR' },
  bookedAt: now,
});

describe(BoxOfficePage, () => {
  it('leads to what can still be sold', async () => {
    openPage({
      events: [
        venueEventMother.build({
          id: 'demo:7',
          title: 'Low Tide',
          status: 'on-sale',
          startsAt: now,
          capacity: 10,
          sold: 4,
        }),
      ],
    });

    await screen.findByText('6 left');
    const link = screen.getByRole('link', { name: 'Sell: Low Tide' });
    expect(link.getAttribute('href')).toMatch(
      /venues\/box-office\/sell-at-the-door\/demo:7$/,
    );
  });

  it('takes a ticket back, and the money leaves the till', async () => {
    const { getTickets } = openPage({ tickets: [SOLD] });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Take back T-1' }),
    );
    const dialog = await screen.findByRole('dialog');
    await userEvent.click(
      await within(dialog).findByRole('button', { name: 'Give back €40' }),
    );

    await screen.findByText('Given back');
    expect(getTickets()[0].status).toBe('cancelled');
    expect(screen.getAllByText('€0')).toHaveLength(2);
  });

  it('lets people who only look change nothing', async () => {
    openPage({
      tickets: [SOLD],
      permissions: ['venues.box-office.view'],
    });

    await screen.findByText(/T-1/);
    expect(screen.queryByRole('button', { name: 'Take back T-1' })).toBeNull();
  });
});

function openPage(seed: VenuesSeed) {
  TestBed.configureTestingModule({
    providers: [provideVenuesFakes({ events: [], ...seed })],
  });
  TestBed.createComponent(BoxOfficePage);
  const tickets = TestBed.inject(TicketRepositoryFake);
  return { getTickets: () => tickets.getTickets() };
}
