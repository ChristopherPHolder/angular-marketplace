import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { goalMother } from '@marketplace/entities/goal/testing';
import { screen } from '@testing-library/dom';
import { GoalCard } from './goal-card/goal-card';
import { GoalHighlight } from './goal-highlight/goal-highlight';
import { GoalLabel } from './goal-label/goal-label';
import { GoalRow } from './goal-row/goal-row';
import { GoalTile } from './goal-tile/goal-tile';
import { provideRouter } from '@angular/router';

describe('the views of a goal', () => {
  it('shows a card with a link to it', async () => {
    mount(GoalCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('On track').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', GoalRow],
    ['tile', GoalTile],
  ])('shows its name in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);

    expect(screen.queryByRole('link')).toBeNull();
  });

  it('says where it stands', async () => {
    mount(GoalLabel);

    expect(await screen.findByText('On track')).toBeTruthy();
  });
});

function mount(view: Type<unknown>, link?: string) {
  const goal = goalMother.build({
    ...{ id: 'demo:1', title: 'Comet', status: 'on-track' },

    dueAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('goal', () => goal)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
