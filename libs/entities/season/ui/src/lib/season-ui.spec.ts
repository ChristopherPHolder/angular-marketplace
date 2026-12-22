import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { seasonMother } from '@marketplace/entities/season/testing';
import { screen } from '@testing-library/dom';
import { SeasonCard } from './season-card/season-card';
import { SeasonLabel } from './season-label/season-label';
import { SeasonRow } from './season-row/season-row';
import { SeasonSkeleton } from './season-skeleton/season-skeleton';
import { provideRouter } from '@angular/router';

describe('the views of a season ticket', () => {
  it('shows a card with a link to it', async () => {
    mount(SeasonCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Draft').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([['row', SeasonRow]])(
    'shows its name in a %s, also without a link',
    async (_, view) => {
      mount(view);

      expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);

      expect(screen.queryByRole('link')).toBeNull();
    },
  );

  it('says where it stands', async () => {
    mount(SeasonLabel);

    expect(await screen.findByText('Draft')).toBeTruthy();
  });

  it('says once that they are loading', async () => {
    TestBed.createComponent(SeasonSkeleton, {
      bindings: [
        inputBinding('count', () => 3),
        inputBinding('like', () => 'row'),
      ],
    });

    const text = await screen.findByText('Loading season tickets');

    expect(screen.getAllByRole('status')).toEqual([
      text.closest('[role=status]'),
    ]);
  });
});

function mount(view: Type<unknown>, link?: string) {
  const season = seasonMother.build({
    ...{ id: 'demo:1', name: 'Comet', status: 'draft' },

    startsAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('season', () => season)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
