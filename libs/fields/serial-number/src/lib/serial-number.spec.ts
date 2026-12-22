import { Type, inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { SerialNumberDisplay } from './serial-number-display/serial-number-display';
import { SerialNumberCardLabel } from './serial-number-card-label/serial-number-card-label';
import { SerialNumberFilter } from './serial-number-filter/serial-number-filter';
import { SerialNumberFormInput } from './serial-number-form-input/serial-number-form-input';
import { SerialNumberComparisonCell } from './serial-number-comparison-cell/serial-number-comparison-cell';
import { SerialNumberTableCell } from './serial-number-table-cell/serial-number-table-cell';
import { SerialNumberSettings } from './serial-number-settings/serial-number-settings';

const attribute: AttributeDefinition = {
  name: 'serial-number',
  label: 'Serial number',
  type: 'serial-number',
};

describe('fields/serial-number', () => {
  it.each([
    ['ab 12-3456', '•••• 3456 Show'],
    [20260412, '•••• 0412 Show'],
  ])('writes %j as %j', async (value, text) => {
    const { read } = show(SerialNumberDisplay, value);

    await expect.poll(read).toBe(text);
  });

  it.each([[''], ['???'], [null], [['A1']]])(
    'shows nothing instead of %j',
    async (wrong) => {
      const { read, value } = show(SerialNumberDisplay, 'ab 12-3456');
      await expect.poll(read).toBe('•••• 3456 Show');

      value.set(wrong);

      await expect.poll(read).toBe('');
    },
  );

  it.each([
    ['card label', SerialNumberCardLabel, 'AB12-3456', '•••• 3456'],
    ['table cell', SerialNumberTableCell, 'AB12-3456', '•••• 3456'],
    ['comparison cell', SerialNumberComparisonCell, 'AB12-3456', '•••• 3456'],
  ])(
    'fits into a %s, and leaves it empty without a value',
    async (_, component, start, text) => {
      const { read, value } = show(component, start);
      await expect.poll(read).toBe(text);

      value.set({ unexpected: true });

      await expect.poll(read).toBe('');
    },
  );

  it('shows the whole number when somebody asks', async () => {
    const { read } = show(SerialNumberDisplay, 'AB12-3456');

    await userEvent.click(await screen.findByRole('button', { name: 'Show' }));

    await expect.poll(read).toBe('AB12-3456 Hide');
  });

  it('cleans up while people type, and says what cannot be in it', async () => {
    const changed = edit(SerialNumberFormInput);
    const field = await screen.findByRole('textbox');

    await userEvent.type(field, 'ab 12');
    expect(changed).toHaveBeenLastCalledWith('AB12');

    await userEvent.type(field, '#');
    await userEvent.tab();
    await screen.findByRole('alert');
    expect(changed).toHaveBeenLastCalledWith(undefined);
  });

  it('finds the exact one, however it was typed', async () => {
    const changed = edit(SerialNumberFilter);

    await userEvent.type(await screen.findByRole('searchbox'), 'ab 12-34');
    await userEvent.tab();
    expect(changed).toHaveBeenLastCalledWith(['AB12-34']);

    await userEvent.clear(screen.getByRole('searchbox'));
    await userEvent.tab();
    expect(changed).toHaveBeenLastCalledWith(undefined);
  });

  it('sets up how the attribute is used', async () => {
    const changed = edit(SerialNumberSettings);

    await userEvent.click(
      await screen.findByLabelText('Let people filter by it'),
    );
    await userEvent.click(screen.getByLabelText('Show it on cards'));

    expect(changed).toHaveBeenLastCalledWith({
      ...attribute,
      filter: 'list',
      onCard: true,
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
