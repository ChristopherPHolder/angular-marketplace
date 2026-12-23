import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { liveShowMother } from '@marketplace/entities/live-show/testing';
import { screen } from '@testing-library/dom';
import { LiveShowCard } from './live-show-card/live-show-card';
import { LiveShowLabel } from './live-show-label/live-show-label';
import { LiveShowRow } from './live-show-row/live-show-row';
import { LiveShowTile } from './live-show-tile/live-show-tile';
import { provideRouter } from '@angular/router';

describe('the views of a live show', () => {
  it('shows a card with a link to it', async () => {
    mount(LiveShowCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Announced').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', LiveShowRow],
    ['tile', LiveShowTile],
  ])('shows its name in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);

    expect(screen.queryByRole('link')).toBeNull();
  });

  it('says where it stands', async () => {
    mount(LiveShowLabel);

    expect(await screen.findByText('Announced')).toBeTruthy();
  });
});

function mount(view: Type<unknown>, link?: string) {
  const liveShow = liveShowMother.build({
    ...{ id: 'demo:1', title: 'Comet', status: 'scheduled' },

    startsAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('liveShow', () => liveShow)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
