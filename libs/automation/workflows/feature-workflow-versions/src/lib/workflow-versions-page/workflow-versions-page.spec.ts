import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  ActivatedRoute,
  convertToParamMap,
} from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  WorkflowsSeed,
  provideWorkflowsFakes,
} from '@marketplace/automation/workflows/testing';
import {
  WorkflowRepositoryFake,
  workflowMother,
} from '@marketplace/entities/workflow/testing';
import { WorkflowVersionsPage } from './workflow-versions-page';
import { of } from 'rxjs';

const flow = (title: string) => ({
  steps: [
    { id: 's1', type: 'trigger', uses: 'order.placed', settings: {} },
    { id: 's2', type: 'action', uses: 'task.start', settings: { title } },
  ],
  links: [{ from: 's1', port: 'next', to: 's2' }],
});
const version = (number: number, note: string, title: string) => ({
  number,
  note,
  publishedById: 'demo:3',
  publishedByName: 'Noor Vale',
  publishedAt: '2026-03-01T08:00:00Z',
  definition: flow(title),
});

describe(WorkflowVersionsPage, () => {
  it('shows what was different, the newest version first', async () => {
    mountVersions();

    const list = await screen.findByRole('list', { name: 'Versions' });
    const [newest] = within(list).getAllByRole('button');
    expect(newest.textContent).toContain('Version 2');
    expect(newest.textContent).toContain('Runs now');
    expect(screen.getByRole('deletion').textContent).toContain('Look');
    expect(screen.getByRole('insertion').textContent).toContain('Look twice');
  });

  it('brings an older version back as a draft', async () => {
    const { repository, router } = mountVersions();
    await userEvent.click(
      await screen.findByRole('button', { name: /Version 1/ }),
    );

    await userEvent.click(
      screen.getByRole('button', { name: 'Go on from this version' }),
    );

    await expect
      .poll(() => decodeURIComponent(router.url))
      .toBe('/harbour/automation/workflows/demo:1');
    expect(repository.getWorkflows()[0]).toMatchObject({
      definition: flow('Look'),
      version: 2,
    });
  });

  it('only lets people look who may not change it', async () => {
    mountVersions({ permissions: ['automation.workflows.view'] });

    await screen.findByRole('list', { name: 'Versions' });
    expect(
      screen.queryByRole('button', { name: 'Go on from this version' }),
    ).toBeNull();
  });

  it('says so when nothing was published', async () => {
    mountVersions({
      workflows: [workflowMother.build({ id: 'demo:1', versions: [] })],
    });

    expect(await screen.findByText(/^It was never published/)).toBeTruthy();
  });
});

function mountVersions(seed: WorkflowsSeed = {}) {
  TestBed.configureTestingModule({
    providers: [
      provideRouter([{ path: '**', children: [] }]),
      {
        provide: ActivatedRoute,
        useValue: { paramMap: of(convertToParamMap({ id: 'demo:1' })) },
      },
      provideWorkflowsFakes({
        workflows: [
          workflowMother.build({
            id: 'demo:1',
            kind: 'flow',
            version: 2,
            versions: [
              version(1, 'First', 'Look'),
              version(2, 'Better', 'Look twice'),
            ],
            definition: flow('Look twice'),
          }),
        ],
        ...seed,
      }),
    ],
  });
  TestBed.createComponent(WorkflowVersionsPage);
  return {
    repository: TestBed.inject(WorkflowRepositoryFake),
    router: TestBed.inject(Router),
  };
}
