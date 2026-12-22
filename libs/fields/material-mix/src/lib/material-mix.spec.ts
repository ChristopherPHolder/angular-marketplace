import { Type, inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { MaterialMixDisplay } from './material-mix-display/material-mix-display';
import { MaterialMixCardLabel } from './material-mix-card-label/material-mix-card-label';
import { MaterialMixFilter } from './material-mix-filter/material-mix-filter';
import { MaterialMixFormInput } from './material-mix-form-input/material-mix-form-input';
import { MaterialMixComparisonCell } from './material-mix-comparison-cell/material-mix-comparison-cell';
import { MaterialMixTableCell } from './material-mix-table-cell/material-mix-table-cell';
import { MaterialMixSettings } from './material-mix-settings/material-mix-settings';

const attribute: AttributeDefinition = {
  name: 'material-mix',
  label: 'Material mix',
  type: 'material-mix',
};

describe('fields/material-mix', () => {
  it.each([
    [
      [
        { name: 'Polyester', share: 20 },
        { name: 'Cotton', share: 80 },
      ],
      '80% Cotton 20% Polyester',
    ],
    [[{ name: 'Wool', share: 100 }, { share: 10 }, 'Silk'], '100% Wool'],
  ])('writes %j as %j', async (value, text) => {
    const { read } = show(MaterialMixDisplay, value);

    await expect.poll(read).toBe(text);
  });

  it.each([
    ['Cotton'],
    [[]],
    [[{ name: 'Cotton', share: '80' }]],
    [[{ name: 'Cotton', share: 180 }]],
    [null],
  ])('shows nothing instead of %j', async (wrong) => {
    const { read, value } = show(MaterialMixDisplay, [
      { name: 'Polyester', share: 20 },
      { name: 'Cotton', share: 80 },
    ]);
    await expect.poll(read).toBe('80% Cotton 20% Polyester');

    value.set(wrong);

    await expect.poll(read).toBe('');
  });

  it.each([
    [
      'card label',
      MaterialMixCardLabel,
      [
        { name: 'Cotton', share: 80 },
        { name: 'Linen', share: 20 },
      ],
      '80% Cotton',
    ],
    [
      'table cell',
      MaterialMixTableCell,
      [
        { name: 'Cotton', share: 80 },
        { name: 'Linen', share: 20 },
      ],
      '80% Cotton',
    ],
    [
      'comparison cell',
      MaterialMixComparisonCell,
      [
        { name: 'Cotton', share: 80 },
        { name: 'Linen', share: 20 },
      ],
      '80% Cotton, 20% Linen',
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

  it('filters by materials', async () => {
    const changed = edit(MaterialMixFilter, undefined, {
      options: ['Cotton', 'Linen', 'Wool'],
    });

    await userEvent.click(await screen.findByLabelText('Linen'));
    await userEvent.click(screen.getByLabelText('Wool'));

    expect(changed).toHaveBeenLastCalledWith(['Linen', 'Wool']);
  });

  it('gives the next material what is missing', async () => {
    const changed = edit(MaterialMixFormInput, [{ name: 'Cotton', share: 80 }]);
    await screen.findByText('20% are missing');

    await userEvent.click(
      screen.getByRole('button', { name: 'Add a material' }),
    );
    const row = within(
      await screen.findByRole('group', { name: 'New material' }),
    );
    await userEvent.type(row.getByLabelText('Material'), 'Linen');

    expect(changed).toHaveBeenLastCalledWith([
      { name: 'Cotton', share: 80 },
      { name: 'Linen', share: 20 },
    ]);
    await expect.poll(() => screen.queryByText(/missing/)).toBeNull();
  });

  it('says when it adds up to too much', async () => {
    edit(MaterialMixFormInput, [
      { name: 'Cotton', share: 80 },
      { name: 'Linen', share: 30.5 },
    ]);

    await screen.findByText('This is 10.5% too much');
  });

  it('lets the market name its materials', async () => {
    const changed = edit(MaterialMixSettings);

    await userEvent.type(
      await screen.findByRole('textbox'),
      'Cotton,Linen{Enter}',
    );

    expect(changed).toHaveBeenLastCalledWith({
      ...attribute,
      options: ['Cotton', 'Linen'],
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
