import { Type, inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TableDisplay } from './table-display/table-display';
import { TableCardLabel } from './table-card-label/table-card-label';
import { TableFilter } from './table-filter/table-filter';
import { TableFormInput } from './table-form-input/table-form-input';
import { TableComparisonCell } from './table-comparison-cell/table-comparison-cell';
import { TableTableCell } from './table-table-cell/table-table-cell';
import { TableSettings } from './table-settings/table-settings';

const attribute: AttributeDefinition = {
  name: 'table',
  label: 'Table',
  type: 'table',
  settings: {
    columns: [
      { label: 'Day', type: 'date' },
      { label: 'Work', type: 'text' },
      { label: 'Read off', type: 'number', unit: 'km' },
      { label: 'Invoice', type: 'yes-no' },
    ],
  },
};

describe('fields/table', () => {
  it.each([
    [
      [
        '2024-03-01 | New brakes | 84000 | yes',
        '2023-02-11 | Oil | 71000 | no',
      ],
      'Table Day Work Read off Invoice Mar 1, 2024 New brakes 84,000 km Yes Feb 11, 2023 Oil 71,000 km No',
      {},
    ],
    [['2024-03-01 | New brakes'], 'Table Day Work Mar 1, 2024 New brakes', {}],
    [
      ['fat | 3.5 | 5'],
      'Table Fact Per 100 g Of a day Fat 3.5 g 5%',
      {
        settings: {
          columns: [
            { label: 'Fact', options: [{ value: 'fat', label: 'Fat' }] },
            { label: 'Per 100 g', type: 'number', unit: 'g' },
            { label: 'Of a day', type: 'number', unit: '%' },
          ],
        },
      },
    ],
    [['Oak'], 'Table Table Oak', { settings: {} }],
  ])('writes %j as %j', async (value, text, changes) => {
    const { read } = show(TableDisplay, value, changes);

    await expect.poll(read).toBe(text);
  });

  it.each([
    ['New brakes'],
    [[]],
    [[' | | ']],
    [[{ work: 'Oil' }]],
    [12],
    [null],
  ])('shows nothing instead of %j', async (wrong) => {
    const { read, value } = show(TableDisplay, [
      '2024-03-01 | New brakes | 84000 | yes',
      '2023-02-11 | Oil | 71000 | no',
    ]);
    await expect
      .poll(read)
      .toBe(
        'Table Day Work Read off Invoice Mar 1, 2024 New brakes 84,000 km Yes Feb 11, 2023 Oil 71,000 km No',
      );

    value.set(wrong);

    await expect.poll(read).toBe('');
  });

  it.each([
    [
      'card label',
      TableCardLabel,
      ['2024-03-01 | Oil', '2023-02-11 | Oil'],
      'Table (2)',
    ],
    ['table cell', TableTableCell, ['2024-03-01 | Oil'], 'Mar 1, 2024, Oil'],
    [
      'table cell',
      TableTableCell,
      ['2024-03-01 | Oil', '| Brakes'],
      'Mar 1, 2024, Oil +1',
    ],
    [
      'comparison cell',
      TableComparisonCell,
      ['2024-03-01 | Oil | 84000'],
      'Mar 1, 2024, Oil, 84,000 km',
    ],
  ])(
    'fits into a %s, and leaves it empty without a value',
    async (_, component, start, text) => {
      const { read, value } = show(component, start);
      await expect.poll(read).toBe(text);

      value.set({ unexpected: true });

      await expect.poll(read).toBe('');
    },
  );

  it('is a table people can go through row by row', async () => {
    show(TableDisplay, ['2024-03-01 | New brakes | 84000']);

    const row = await screen.findByRole('row', { name: /brakes/ });
    expect(within(row).getByRole('rowheader').textContent.trim()).toBe(
      'Mar 1, 2024',
    );
    expect(
      within(row)
        .getAllByRole('cell')
        .map((cell) => cell.textContent.trim()),
    ).toEqual(['New brakes', '84,000\u00a0km']);
  });

  it('filters out listings without one', async () => {
    const changed = edit(TableFilter);

    await userEvent.click(
      await screen.findByRole('switch', { name: 'Only with Table' }),
    );
    expect(changed).toHaveBeenLastCalledWith(true);

    await userEvent.click(
      screen.getByRole('switch', { name: 'Only with Table' }),
    );
    expect(changed).toHaveBeenLastCalledWith(undefined);
  });

  it('takes one line after the other', async () => {
    const changed = edit(TableFormInput, [
      '2024-03-01 | New brakes | 84000 | yes',
    ]);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Add a line' }),
    );
    const line = within(await screen.findByRole('group', { name: 'New line' }));
    await userEvent.type(line.getByLabelText('Work'), 'Oil');

    expect(changed).toHaveBeenLastCalledWith([
      '2024-03-01 | New brakes | 84000 | yes',
      '| Oil |  |',
    ]);
  });

  it('lets the market write the columns', async () => {
    const changed = edit(TableSettings, undefined, {
      settings: { columns: [{ label: 'Day', type: 'date' }] },
    });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Add a line' }),
    );
    const line = within(await screen.findByRole('group', { name: 'New line' }));
    await userEvent.type(line.getByLabelText('Name'), 'Read off');
    const second = within(await screen.findByRole('group', { name: 'Line 2' }));
    await userEvent.selectOptions(
      second.getByLabelText('What goes in it'),
      'number',
    );
    await userEvent.type(second.getByLabelText('Unit'), 'km');

    expect(changed).toHaveBeenLastCalledWith({
      ...attribute,
      settings: {
        columns: [
          { name: 'day', label: 'Day', type: 'date' },
          { name: 'read-off', label: 'Read off', type: 'number', unit: 'km' },
        ],
      },
    });
  });

  function show(
    component: Type<unknown>,
    start: unknown,
    changes: Partial<AttributeDefinition> = {},
  ) {
    const value = signal(start);
    const { nativeElement } = TestBed.createComponent(component, {
      bindings: [
        inputBinding('attribute', () => ({ ...attribute, ...changes })),
        inputBinding('value', value),
      ],
    });
    const element = nativeElement as HTMLElement;
    return {
      value,
      read: () => element.textContent.replace(/\s+/g, ' ').trim(),
    };
  }

  /** Hands every change back in, as a form does. */
  function edit(
    component: Type<unknown>,
    start?: unknown,
    changes: Partial<AttributeDefinition> = {},
  ) {
    const value = signal(start);
    const changed = vi.fn();
    TestBed.createComponent(component, {
      bindings: [
        inputBinding('attribute', () => ({ ...attribute, ...changes })),
        inputBinding('value', value),
        outputBinding('valueChange', (next) => {
          value.set(next);
          changed(next);
        }),
      ],
    });
    return changed;
  }
});
