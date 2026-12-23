import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { routeMother } from '@marketplace/entities/route/testing';
import { screen } from '@testing-library/dom';
import { RouteCard } from './route-card/route-card';
import { RouteHighlight } from './route-highlight/route-highlight';
import { RouteLabel } from './route-label/route-label';
import { RouteRow } from './route-row/route-row';
import { RouteTile } from './route-tile/route-tile';
import { provideRouter } from '@angular/router';

describe('the views of a round', () => {
  it('shows a card with a link to it', async () => {
    mount(RouteCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Planned').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', RouteRow],
    ['tile', RouteTile],
  ])('shows its name in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);

    expect(screen.queryByRole('link')).toBeNull();
  });

  it('says where it stands', async () => {
    mount(RouteLabel);

    expect(await screen.findByText('Planned')).toBeTruthy();
  });
});

function mount(view: Type<unknown>, link?: string) {
  const route = routeMother.build({
    ...{ id: 'demo:1', name: 'Comet', status: 'planned' },

    startsAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('route', () => route)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
