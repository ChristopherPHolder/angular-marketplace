import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { ticketMother } from '@marketplace/entities/ticket/testing';
import { screen } from '@testing-library/dom';
import { TicketCard } from './ticket-card/ticket-card';
import { TicketLabel } from './ticket-label/ticket-label';
import { TicketRow } from './ticket-row/ticket-row';
import { TicketSkeleton } from './ticket-skeleton/ticket-skeleton';
import { provideRouter } from '@angular/router';

describe('the views of a ticket', () => {
  it('shows a card with a link to it', async () => {
    mount(TicketCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Held for a moment').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([['row', TicketRow]])(
    'shows the amount in a %s, also without a link',
    async (_, view) => {
      mount(view);

      expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);
      expect(screen.getAllByText('€120').length).toBeGreaterThan(0);
      expect(screen.queryByRole('link')).toBeNull();
    },
  );

  it('says where it stands', async () => {
    mount(TicketLabel);

    expect(await screen.findByText('Held for a moment')).toBeTruthy();
  });

  it('says once that they are loading', async () => {
    TestBed.createComponent(TicketSkeleton, {
      bindings: [
        inputBinding('count', () => 3),
        inputBinding('like', () => 'row'),
      ],
    });

    const text = await screen.findByText('Loading tickets');

    expect(screen.getAllByRole('status')).toEqual([
      text.closest('[role=status]'),
    ]);
  });
});

function mount(view: Type<unknown>, link?: string) {
  const ticket = ticketMother.build({
    ...{ id: 'demo:1', number: 'Comet', status: 'reserved' },

    price: { amount: 120, currency: 'EUR' },
    bookedAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('ticket', () => ticket)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
