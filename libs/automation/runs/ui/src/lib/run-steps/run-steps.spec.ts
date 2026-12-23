import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import type { Flow } from '@marketplace/automation/workflows/util';
import { provideMarket } from '@marketplace/core/configuration/testing';
import type { WorkflowRunStep } from '@marketplace/entities/workflow-run/model';
import { RunSteps } from './run-steps';

const flow: Flow = {
  steps: [
    { id: 's1', type: 'condition', settings: {}, x: 0, y: 0 },
    { id: 's2', type: 'approval', settings: {}, x: 0, y: 0 },
    {
      id: 's3',
      type: 'action',
      uses: 'task.start',
      settings: {},
      x: 0,
      y: 0,
    },
  ],
  links: [],
};
const step = (more: Partial<WorkflowRunStep>): WorkflowRunStep => ({
  stepId: 's1',
  name: 'Is it a lot?',
  type: 'condition',
  result: 'done',
  startedAt: '2026-03-09T12:00:00Z',
  milliseconds: 0,
  attempts: 1,
  ...more,
});

describe(RunSteps, () => {
  it('says which way it went', async () => {
    mountSteps([step({ port: 'no' })]);

    expect(await screen.findByText('No')).toBeTruthy();
  });

  it('shows who agreed, with what they said', async () => {
    mountSteps([
      step({
        stepId: 's2',
        type: 'approval',
        name: 'Ask the team',
        output: {
          asked: 'l1',
          answers: [
            {
              answeredById: 'demo:27',
              answer: 'approved',
              at: '2026-03-09T13:00:00Z',
              note: 'Known customer',
            },
          ],
        },
      }),
    ]);

    expect(await screen.findByText('Known customer')).toBeTruthy();
    expect(screen.queryByText('l1')).toBeNull();
  });

  it('names what an action was told, and how often it tried', async () => {
    mountSteps([
      step({
        stepId: 's3',
        type: 'action',
        name: 'Hand out a task',
        attempts: 3,
        input: { title: 'Look at A-10401', priority: 'high' },
      }),
    ]);

    expect(await screen.findByText('What is to do')).toBeTruthy();
    expect(screen.getByText('Look at A-10401')).toBeTruthy();
    expect(screen.getByText('High')).toBeTruthy();
    expect(screen.getByText('3 tries')).toBeTruthy();
  });
});

function mountSteps(steps: readonly WorkflowRunStep[]) {
  TestBed.configureTestingModule({ providers: [provideMarket()] });
  TestBed.createComponent(RunSteps, {
    bindings: [
      inputBinding('steps', () => steps),
      inputBinding('flow', () => flow),
    ],
  });
}
