import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Flow } from '@marketplace/automation/workflows/util';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { FlowOutline } from './flow-outline';

const flow: Flow = {
  steps: [
    { id: 's3', type: 'end', settings: {}, x: 0, y: 320 },
    { id: 's2', type: 'approval', settings: {}, x: 0, y: 160 },
    { id: 's1', type: 'trigger', uses: 'by-hand', settings: {}, x: 0, y: 0 },
  ],
  links: [
    { from: 's1', port: 'next', to: 's2' },
    { from: 's2', port: 'approved', to: 's3' },
  ],
};

describe(FlowOutline, () => {
  it('lists the steps in the order they happen', async () => {
    mountOutline();

    const steps = await screen.findAllByRole('button');

    expect(steps.map((one) => one.textContent?.trim())).toEqual([
      'Somebody starts it',
      'Approval',
      'End',
    ]);
  });

  it('says where each way leads', async () => {
    mountOutline();

    const declined = await screen.findByText('Declined');

    const [, ways] = screen.getAllByRole('list');
    expect(ways.contains(declined)).toBe(true);
    expect(
      within(ways)
        .getAllByRole('listitem')
        .map((one) => one.textContent?.replace(/\s+/g, ' ').trim()),
    ).toEqual(['Approved End', 'Declined Nothing happens']);
  });

  it('opens a step', async () => {
    const chosen = vi.fn();
    mountOutline(chosen);

    await userEvent.click(await screen.findByRole('button', { name: 'End' }));

    expect(chosen).toHaveBeenCalledWith('s3');
  });
});

function mountOutline(chosen = vi.fn()) {
  TestBed.configureTestingModule({
    providers: [provideMarket({ market: 'harbour', name: 'Harbour' })],
  });
  TestBed.createComponent(FlowOutline, {
    bindings: [
      inputBinding('flow', () => flow),
      outputBinding('chosen', chosen),
    ],
  });
}
