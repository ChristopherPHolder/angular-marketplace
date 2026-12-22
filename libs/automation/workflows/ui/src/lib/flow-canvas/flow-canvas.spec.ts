import { Binding, inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { fireEvent, screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Flow, checkFlow } from '@marketplace/automation/workflows/util';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { FlowCanvas } from './flow-canvas';

const flow: Flow = {
  steps: [
    {
      id: 's1',
      type: 'trigger',
      uses: 'order.placed',
      settings: {},
      x: 0,
      y: 0,
    },
    {
      id: 's2',
      type: 'condition',
      settings: {
        match: 'all',
        rules: [{ field: 'total', is: 'more', value: 500 }],
      },
      x: 0,
      y: 160,
    },
    { id: 's3', type: 'approval', settings: {}, x: 0, y: 320 },
  ],
  links: [
    { from: 's1', port: 'next', to: 's2' },
    { from: 's2', port: 'yes', to: 's3' },
  ],
};

describe(FlowCanvas, () => {
  it('says what each step does, and what is wrong with it', async () => {
    await mountCanvas([inputBinding('problems', () => checkFlow(flow))]);

    expect(getStepNames()).toEqual([
      'An order was placed',
      'Condition, Total is more than 500',
      'Approval, 1 to correct',
    ]);
  });

  it('tells which step somebody chose', async () => {
    const chosen = vi.fn();
    await mountCanvas([outputBinding('chosen', chosen)]);

    fireEvent.pointerDown(getStep(/^Condition/), { button: 0 });

    expect(chosen).toHaveBeenCalledWith('s2');
  });

  it('only lets people look unless it can be changed', async () => {
    await mountCanvas();

    expect(screen.queryByRole('button', { name: /^Add a step/ })).toBeNull();
  });

  it('asks for a step at a way out', async () => {
    const added = vi.fn();
    await mountCanvas([
      inputBinding('editable', () => true),
      outputBinding('added', added),
    ]);

    await userEvent.click(
      screen.getByRole('button', {
        name: 'Add a step after “Condition”, No',
      }),
    );

    expect(added).toHaveBeenCalledWith({ from: 's2', port: 'no' });
  });

  it('leads a way to the step it is pulled to', async () => {
    const connected = vi.fn();
    const added = vi.fn();
    await mountCanvas([
      inputBinding('editable', () => true),
      outputBinding('connected', connected),
      outputBinding('added', added),
    ]);
    const way = screen.getByRole('button', {
      name: 'Add a step after “Condition”, No',
    });

    fireEvent.pointerDown(way, { pointerId: 1, clientX: 0, clientY: 0 });
    fireEvent.pointerMove(way, { pointerId: 1, clientX: 90, clientY: 400 });
    fireEvent.pointerUp(way, { pointerId: 1, clientX: 90, clientY: 400 });
    fireEvent.click(way);

    expect(connected).toHaveBeenCalledWith({
      from: 's2',
      port: 'no',
      to: 's3',
    });
    expect(added).not.toHaveBeenCalled();
  });

  it('moves a step with the arrow keys, in the units of the workflow', async () => {
    const moved = vi.fn();
    await mountCanvas([
      inputBinding('editable', () => true),
      outputBinding('moved', moved),
    ]);
    getStep('An order was placed').focus();

    await userEvent.keyboard('{ArrowRight}');

    expect(moved).toHaveBeenCalledWith({ id: 's1', x: 8, y: 0 });
  });

  it('shows how a run went', async () => {
    await mountCanvas([
      inputBinding('states', signal({ s1: 'done', s2: 'done', s3: 'waiting' })),
    ]);

    expect(screen.getByRole('img', { name: 'Waiting' })).toBeTruthy();
    expect(screen.getAllByRole('img', { name: 'Done' })).toHaveLength(2);
  });
});

async function mountCanvas(bindings: readonly Binding[] = []) {
  TestBed.configureTestingModule({
    providers: [provideMarket({ market: 'harbour', name: 'Harbour' })],
  });
  TestBed.createComponent(FlowCanvas, {
    bindings: [
      inputBinding('flow', () => flow),
      inputBinding('label', () => 'Check large orders'),
      ...bindings,
    ],
  });
  await screen.findByRole('group', { name: 'Check large orders' });
  await expect.poll(getStepNames).toHaveLength(3);
}

const getStep = (name: string | RegExp) => screen.getByRole('button', { name });
const getStepNames = () =>
  screen
    .getAllByRole('button', { pressed: false })
    .map((one) => one.getAttribute('aria-label'));
