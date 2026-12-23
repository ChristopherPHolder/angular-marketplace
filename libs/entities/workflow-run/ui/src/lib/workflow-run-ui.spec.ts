import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { workflowRunMother } from '@marketplace/entities/workflow-run/testing';
import { screen } from '@testing-library/dom';
import { WorkflowRunCard } from './workflow-run-card/workflow-run-card';
import { WorkflowRunLabel } from './workflow-run-label/workflow-run-label';
import { WorkflowRunRow } from './workflow-run-row/workflow-run-row';
import { WorkflowRunSkeleton } from './workflow-run-skeleton/workflow-run-skeleton';
import { provideRouter } from '@angular/router';

describe('the views of a run', () => {
  it('shows a card with a link to it', async () => {
    mount(WorkflowRunCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet: Eastmere' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Running').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([['row', WorkflowRunRow]])(
    'shows its name in a %s, also without a link',
    async (_, view) => {
      mount(view);

      expect(
        (await screen.findAllByText('Comet: Eastmere')).length,
      ).toBeGreaterThan(0);

      expect(screen.queryByRole('link')).toBeNull();
    },
  );

  it('says where it stands', async () => {
    mount(WorkflowRunLabel);

    expect(await screen.findByText('Running')).toBeTruthy();
  });

  it('says once that they are loading', async () => {
    TestBed.createComponent(WorkflowRunSkeleton, {
      bindings: [
        inputBinding('count', () => 3),
        inputBinding('like', () => 'row'),
      ],
    });

    const text = await screen.findByText('Loading runs');

    expect(screen.getAllByRole('status')).toEqual([
      text.closest('[role=status]'),
    ]);
  });
});

function mount(view: Type<unknown>, link?: string) {
  const workflowRun = workflowRunMother.build({
    ...{
      id: 'demo:1',
      number: 'Comet',
      workflowName: 'Eastmere',
      status: 'running',
    },

    startedAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('workflowRun', () => workflowRun)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
