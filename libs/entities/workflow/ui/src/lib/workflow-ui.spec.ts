import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { workflowMother } from '@marketplace/entities/workflow/testing';
import { screen } from '@testing-library/dom';
import { WorkflowCard } from './workflow-card/workflow-card';
import { WorkflowLabel } from './workflow-label/workflow-label';
import { WorkflowRow } from './workflow-row/workflow-row';
import { WorkflowSkeleton } from './workflow-skeleton/workflow-skeleton';
import { provideRouter } from '@angular/router';

describe('the views of a workflow', () => {
  it('shows a card with a link to it', async () => {
    mount(WorkflowCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Draft').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([['row', WorkflowRow]])(
    'shows its name in a %s, also without a link',
    async (_, view) => {
      mount(view);

      expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);

      expect(screen.queryByRole('link')).toBeNull();
    },
  );

  it('says where it stands', async () => {
    mount(WorkflowLabel);

    expect(await screen.findByText('Draft')).toBeTruthy();
  });

  it('says once that they are loading', async () => {
    TestBed.createComponent(WorkflowSkeleton, {
      bindings: [
        inputBinding('count', () => 3),
        inputBinding('like', () => 'row'),
      ],
    });

    const text = await screen.findByText('Loading workflows');

    expect(screen.getAllByRole('status')).toEqual([
      text.closest('[role=status]'),
    ]);
  });
});

function mount(view: Type<unknown>, link?: string) {
  const workflow = workflowMother.build({
    ...{ id: 'demo:1', name: 'Comet', status: 'draft' },

    updatedAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('workflow', () => workflow)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
