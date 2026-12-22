import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { venueEventMother } from '@marketplace/entities/venue-event/testing';
import { screen } from '@testing-library/dom';
import { VenueEventCard } from './venue-event-card/venue-event-card';
import { VenueEventLabel } from './venue-event-label/venue-event-label';
import { VenueEventRow } from './venue-event-row/venue-event-row';
import { VenueEventSkeleton } from './venue-event-skeleton/venue-event-skeleton';
import { VenueEventTile } from './venue-event-tile/venue-event-tile';
import { provideRouter } from '@angular/router';

describe('the views of an event', () => {
  it('shows a card with a link to it', async () => {
    mount(VenueEventCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Draft').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', VenueEventRow],
    ['tile', VenueEventTile],
  ])('shows its name in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);

    expect(screen.queryByRole('link')).toBeNull();
  });

  it('says where it stands', async () => {
    mount(VenueEventLabel);

    expect(await screen.findByText('Draft')).toBeTruthy();
  });

  it('says once that they are loading', async () => {
    TestBed.createComponent(VenueEventSkeleton, {
      bindings: [
        inputBinding('count', () => 3),
        inputBinding('like', () => 'row'),
      ],
    });

    const text = await screen.findByText('Loading events');

    expect(screen.getAllByRole('status')).toEqual([
      text.closest('[role=status]'),
    ]);
  });
});

function mount(view: Type<unknown>, link?: string) {
  const venueEvent = venueEventMother.build({
    ...{ id: 'demo:1', title: 'Comet', status: 'draft' },

    startsAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('venueEvent', () => venueEvent)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
