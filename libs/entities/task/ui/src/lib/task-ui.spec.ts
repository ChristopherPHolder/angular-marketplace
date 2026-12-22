import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { taskMother } from '@marketplace/entities/task/testing';
import { screen } from '@testing-library/dom';
import { TaskCard } from './task-card/task-card';
import { TaskLabel } from './task-label/task-label';
import { TaskRow } from './task-row/task-row';
import { TaskSkeleton } from './task-skeleton/task-skeleton';
import { provideRouter } from '@angular/router';

describe('the views of a task', () => {
  it('shows a card with a link to it', async () => {
    mount(TaskCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Open').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([['row', TaskRow]])(
    'shows its name in a %s, also without a link',
    async (_, view) => {
      mount(view);

      expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);

      expect(screen.queryByRole('link')).toBeNull();
    },
  );

  it('says where it stands', async () => {
    mount(TaskLabel);

    expect(await screen.findByText('Open')).toBeTruthy();
  });

  it('says once that they are loading', async () => {
    TestBed.createComponent(TaskSkeleton, {
      bindings: [
        inputBinding('count', () => 3),
        inputBinding('like', () => 'row'),
      ],
    });

    const text = await screen.findByText('Loading tasks');

    expect(screen.getAllByRole('status')).toEqual([
      text.closest('[role=status]'),
    ]);
  });
});

function mount(view: Type<unknown>, link?: string) {
  const task = taskMother.build({
    ...{ id: 'demo:1', title: 'Comet', status: 'open' },

    dueAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('task', () => task)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
