import { TestBed } from '@angular/core/testing';
import {
  provideRouter,
  ActivatedRoute,
  convertToParamMap,
} from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import { RunsApi } from '@marketplace/automation/runs/data-access';
import {
  WorkflowsSeed,
  provideWorkflowsFakes,
} from '@marketplace/automation/workflows/testing';
import { workflowMother } from '@marketplace/entities/workflow/testing';
import {
  WorkflowRunRepositoryFake,
  provideWorkflowRunRepositoryFake,
  workflowRunMother,
} from '@marketplace/entities/workflow-run/testing';
import { RunPage } from './run-page';

describe(RunPage, () => {
  it('shows the version that ran, and how far it came', async () => {
    await mountRun();

    const canvas = await screen.findByRole('group', {
      name: 'The way it took',
    });
    expect(
      await within(canvas).findByRole('button', { name: /^An order was/ }),
    ).toBeTruthy();
    expect(within(canvas).getByRole('img', { name: 'Done' })).toBeTruthy();
    expect(within(canvas).getByRole('img', { name: 'Failed' })).toBeTruthy();
  });

  it('tries the step again that failed', async () => {
    const { retried } = await mountRun();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Try the step again' }),
    );

    await expect.poll(() => retried).toEqual(['demo:4']);
  });

  it('lets only those change it who look after runs', async () => {
    await mountRun({ permissions: ['automation.runs.view'] });

    expect(await screen.findByText('Nobody has time')).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'End it' })).toBeNull();
  });
});

const kept = {
  startedAt: '2026-03-09T12:00:00Z',
  milliseconds: 12,
  attempts: 1,
};
const run = workflowRunMother.build({
  id: 'demo:4',
  status: 'failed',
  workflowId: 'demo:1',
  version: 1,
  problem: 'Nobody has time',
  steps: [
    {
      ...kept,
      stepId: 's1',
      name: 'An order was placed',
      type: 'trigger',
      result: 'done',
      port: 'next',
    },
    {
      ...kept,
      stepId: 's2',
      name: 'Hand out a task',
      type: 'action',
      result: 'failed',
    },
  ],
});
const definition = {
  steps: [
    { id: 's1', type: 'trigger', uses: 'order.placed' },
    { id: 's2', type: 'action', uses: 'task.start', y: 160 },
  ],
  links: [{ from: 's1', port: 'next', to: 's2' }],
};

async function mountRun(seed: WorkflowsSeed = {}) {
  const retried: string[] = [];
  TestBed.configureTestingModule({
    providers: [
      provideWorkflowsFakes({
        workflows: [
          workflowMother.build({
            id: 'demo:1',
            version: 2,
            versions: [
              {
                number: 1,
                note: '',
                publishedById: 'demo:3',
                publishedByName: 'Noor Vale',
                publishedAt: '2026-03-01T12:00:00Z',
                definition,
              },
            ],
            definition: {},
          }),
        ],
        ...seed,
      }),
      provideWorkflowRunRepositoryFake(),
      {
        provide: RunsApi,
        useValue: {
          retry: async (id: string) => void retried.push(id),
          stop: async () => undefined,
        } satisfies Pick<RunsApi, keyof RunsApi>,
      },
      provideRouter([]),
      {
        provide: ActivatedRoute,
        useValue: { paramMap: of(convertToParamMap({ id: 'demo:4' })) },
      },
    ],
  });
  TestBed.inject(WorkflowRunRepositoryFake).setWorkflowRuns([run]);
  TestBed.createComponent(RunPage);
  return { retried };
}
