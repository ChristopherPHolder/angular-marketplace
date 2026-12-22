import {
  inputBinding,
  outputBinding,
  signal,
  twoWayBinding,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { RowColumn } from '@marketplace/core/forms/util';
import { RowsControl } from './rows-control';

const columns: readonly RowColumn[] = [
  { name: 'day', label: 'Day', type: 'date' },
  { name: 'work', label: 'Work', type: 'text' },
  { name: 'paid', label: 'Paid', type: 'yes-no' },
];

describe(RowsControl, () => {
  it('adds a line and goes there', async () => {
    const { value } = mountRows([]);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Add a line' }),
    );
    await expect
      .poll(() => document.activeElement)
      .toBe(screen.getByLabelText('Day'));
    await userEvent.type(screen.getByLabelText('Work'), 'Oil | filter');
    await userEvent.click(screen.getByLabelText('Paid'));

    expect(value()).toEqual(['| Oil / filter | yes']);
  });

  it('starts with the lines there are, and leaves the others alone', async () => {
    const { value } = mountRows(['2024-03-01 | Brakes | no', '| Tyres | yes']);
    const second = within(await screen.findByRole('group', { name: 'Line 2' }));

    await userEvent.type(second.getByLabelText('Work'), ', all four');

    expect(value()).toEqual([
      '2024-03-01 | Brakes | no',
      '| Tyres, all four | yes',
    ]);
  });

  it('goes on with the next line after removing one', async () => {
    const { value } = mountRows(['| Brakes | no', '| Tyres | no']);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove line 1' }),
    );

    expect(value()).toEqual(['| Tyres | no']);
    await expect
      .poll(() => document.activeElement)
      .toBe(screen.getByRole('button', { name: 'Remove line 1' }));
  });

  it('goes back to the button for a new one when none is left', async () => {
    mountRows(['| Brakes | no']);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove line 1' }),
    );

    await expect
      .poll(() => document.activeElement)
      .toBe(screen.getByRole('button', { name: 'Add a line' }));
  });

  it('moves a line, and stays with it', async () => {
    const { value } = mountRows(['| A | no', '| B | no', '| C | no']);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Move line 3 up' }),
    );

    expect(value()).toEqual(['| A | no', '| C | no', '| B | no']);
    await expect
      .poll(() => document.activeElement)
      .toBe(screen.getByRole('button', { name: 'Move line 2 up' }));
  });

  it('takes no more lines than there is room for', async () => {
    mountRows(['| A | no', '| B | no'], 2);

    const add = await screen.findByRole('button', { name: 'Add a line' });

    expect((add as HTMLButtonElement).disabled).toBe(true);
  });

  it('counts as visited once somebody leaves it, not between its cells', async () => {
    const { touch } = mountRows(['| A | no']);
    await userEvent.click(await screen.findByLabelText('Work'));

    await userEvent.click(screen.getByLabelText('Day'));
    expect(touch).not.toHaveBeenCalled();
    await userEvent.click(document.body);

    expect(touch).toHaveBeenCalledTimes(1);
  });

  function mountRows(rows: readonly string[], most?: number) {
    const value = signal(rows);
    const touch = vi.fn();
    TestBed.createComponent(RowsControl, {
      bindings: [
        inputBinding('columns', () => columns),
        inputBinding('most', () => most),
        twoWayBinding('value', value),
        outputBinding('touch', touch),
      ],
    });
    return { value, touch };
  }
});
