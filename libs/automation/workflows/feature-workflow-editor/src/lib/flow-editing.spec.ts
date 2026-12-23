import { TestBed } from '@angular/core/testing';
import { provideWorkflowsFakes } from '@marketplace/automation/workflows/testing';
import { addStep, changeStep } from '@marketplace/automation/workflows/util';
import {
  WorkflowRepositoryFake,
  workflowMother,
} from '@marketplace/entities/workflow/testing';
import { FlowEditing } from './flow-editing';

describe(FlowEditing, () => {
  it('takes a whole word back at once', () => {
    const { editing } = openWorkflow();

    rename(editing, 'L');
    rename(editing, 'Look');
    editing.undo();

    expect(editing.flow().steps[0].name).toBeUndefined();
    expect(editing.canUndo()).toBe(false);
  });

  it('makes a change again', () => {
    const { editing } = openWorkflow();
    rename(editing, 'Look');
    editing.undo();

    editing.redo();

    expect(editing.flow().steps[0].name).toBe('Look');
  });

  it('counts nothing that changed nothing', () => {
    const { editing } = openWorkflow();

    editing.change((flow) => ({ ...flow }));

    expect(editing.canUndo()).toBe(false);
    expect(editing.state()).toBe('saved');
  });

  it('saves by itself after a short pause', async () => {
    vi.useFakeTimers();
    onTestFinished(() => void vi.useRealTimers());
    const { editing, getSteps } = openWorkflow();

    editing.change((flow) => addStep(flow, { type: 'end' }));
    expect(editing.state()).toBe('changed');
    await vi.advanceTimersByTimeAsync(1_000);

    expect(editing.state()).toBe('saved');
    expect(getSteps()).toHaveLength(2);
  });

  it('keeps everything when saving fails, and tries again', async () => {
    const { editing, repository, getSteps } = openWorkflow();
    editing.change((flow) => addStep(flow, { type: 'end' }));

    repository.setWorkflows([]);
    await expect(editing.saveNow()).resolves.toBe(false);
    expect(editing.state()).toBe('failed');

    repository.setWorkflows([workflow]);
    await expect(editing.saveNow()).resolves.toBe(true);
    expect(getSteps()).toHaveLength(2);
  });
});

const workflow = workflowMother.build({
  id: 'demo:1',
  kind: 'flow',
  definition: {
    steps: [{ id: 's1', type: 'trigger', uses: 'order.placed', settings: {} }],
    links: [],
  },
});

const rename = (editing: FlowEditing, name: string) =>
  editing.change((flow) => changeStep(flow, 's1', { name }), 's1');

function openWorkflow() {
  TestBed.configureTestingModule({
    providers: [provideWorkflowsFakes({ workflows: [workflow] }), FlowEditing],
  });
  const editing = TestBed.inject(FlowEditing);
  const repository = TestBed.inject(WorkflowRepositoryFake);
  editing.open(workflow);
  return {
    editing,
    repository,
    getSteps: () => repository.getWorkflows()[0].definition['steps'],
  };
}
