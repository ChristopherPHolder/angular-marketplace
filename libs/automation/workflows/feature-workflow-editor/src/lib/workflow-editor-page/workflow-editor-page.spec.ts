import { TestBed } from '@angular/core/testing';
import {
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
import { provideModulesFake } from '@marketplace/core/modules/testing';
import {
  WorkflowRepositoryFake,
  workflowMother,
} from '@marketplace/entities/workflow/testing';
import { WorkflowEditorPage } from './workflow-editor-page';
import { of } from 'rxjs';

describe(WorkflowEditorPage, () => {
  it('puts a step behind another one, and asks what it needs', async () => {
    await mountEditor();

    await userEvent.click(
      screen.getAllByRole('button', { name: /^Add a step/ })[0],
    );
    await userEvent.click(
      await within(screen.getByRole('complementary')).findByRole('button', {
        name: /Hand out a task/,
      }),
    );

    expect(
      await screen.findByRole('textbox', { name: /What is to do/ }),
    ).toBeTruthy();
  });

  it('mentions what is known about the order in a text', async () => {
    const { chooseStep, getSettings } = await mountEditor();
    await chooseStep('Hand out a task');

    const title = await screen.findByRole<HTMLInputElement>('textbox', {
      name: /What is to do/,
    });
    await userEvent.type(title, 'Look at ');
    await userEvent.click(screen.getByRole('button', { name: 'Order number' }));

    expect(title.value).toBe('Look at {number}');
    await expect
      .poll(() => getSettings('s2'), { timeout: 3_000 })
      .toMatchObject({ title: 'Look at {number}' });
  });

  it('says what is missing before anything is published', async () => {
    const { chooseStep } = await mountEditor();
    await chooseStep('Hand out a task');
    await screen.findByRole('textbox', { name: /What is to do/ });

    await userEvent.click(screen.getByRole('button', { name: 'Publish' }));

    const drawer = await screen.findByRole('dialog', { name: 'Publish' });
    expect(
      within(drawer).getByRole('heading', { name: 'Correct this first' }),
    ).toBeTruthy();
    expect(
      within(drawer).queryByRole('button', { name: /^Publish/ }),
    ).toBeNull();
  });

  it('goes through it with an example', async () => {
    await mountEditor();

    await userEvent.click(screen.getByRole('button', { name: 'Try it out' }));

    expect(
      await screen.findByRole('button', { name: 'Go through it' }),
    ).toBeTruthy();
    expect(
      screen.getByText('Nothing really happens. Nobody gets a message.'),
    ).toBeTruthy();
  });

  it('changes nothing for somebody who only looks', async () => {
    await mountEditor({ permissions: ['automation.workflows.view'] });

    expect(screen.queryByRole('button', { name: /^Add a step/ })).toBeNull();
    expect(screen.queryByRole('button', { name: 'Publish' })).toBeNull();
  });
});

async function mountEditor(seed: WorkflowsSeed = {}) {
  TestBed.configureTestingModule({
    providers: [
      provideWorkflowsFakes({
        workflows: [
          workflowMother.build({
            id: 'demo:1',
            name: 'Check large orders',
            kind: 'flow',
            ownerId: 'demo:27',
            version: 0,
            versions: [],
            definition: {
              steps: [
                { id: 's1', type: 'trigger', uses: 'order.placed' },
                { id: 's2', type: 'action', uses: 'task.start', y: 160 },
              ],
              links: [{ from: 's1', port: 'next', to: 's2' }],
            },
          }),
        ],
        ...seed,
      }),
      provideModulesFake(),
      provideRouter([]),
      {
        provide: ActivatedRoute,
        useValue: { paramMap: of(convertToParamMap({ id: 'demo:1' })) },
      },
    ],
  });
  const repository = TestBed.inject(WorkflowRepositoryFake);
  TestBed.createComponent(WorkflowEditorPage);
  const outline = await screen.findByRole('complementary');
  await within(outline).findByRole('list');
  return {
    chooseStep: async (name: string) =>
      userEvent.click(
        within(outline).getByRole('button', { name: new RegExp(name) }),
      ),
    getSettings: (id: string) =>
      (
        repository.getWorkflows()[0].definition['steps'] as readonly {
          id: string;
          settings: unknown;
        }[]
      ).find((one) => one.id === id)?.settings,
  };
}
