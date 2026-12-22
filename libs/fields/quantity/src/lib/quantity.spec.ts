import { Type, inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { QuantityDisplay } from './quantity-display/quantity-display';
import { QuantityCardLabel } from './quantity-card-label/quantity-card-label';
import { QuantityFilter } from './quantity-filter/quantity-filter';
import { QuantityFormInput } from './quantity-form-input/quantity-form-input';
import { QuantityComparisonCell } from './quantity-comparison-cell/quantity-comparison-cell';
import { QuantityTableCell } from './quantity-table-cell/quantity-table-cell';
import { QuantitySettings } from './quantity-settings/quantity-settings';

const attribute: AttributeDefinition = {
  name: 'quantity',
  label: 'Quantity',
  type: 'quantity',
};

describe('fields/quantity', () => {
  it.each([
    [12, '12', {}],
    [1200, '1,200 pieces', { unit: 'pieces' }],
    [0, 'None', { unit: 'pieces' }],
  ])('writes %j as %j', async (value, text, changes) => {
    const { read } = show(QuantityDisplay, value, changes);

    await expect.poll(read).toBe(text);
  });

  it.each([[2.5], [-1], ['12'], [null]])(
    'shows nothing instead of %j',
    async (wrong) => {
      const { read, value } = show(QuantityDisplay, 12);
      await expect.poll(read).toBe('12');

      value.set(wrong);

      await expect.poll(read).toBe('');
    },
  );

  it.each([
    ['card label', QuantityCardLabel, 6, '6 ×'],
    ['table cell', QuantityTableCell, 1200, '1,200'],
    ['comparison cell', QuantityComparisonCell, 0, 'None'],
  ])(
    'fits into a %s, and leaves it empty without a value',
    async (_, component, start, text) => {
      const { read, value } = show(component, start);
      await expect.poll(read).toBe(text);

      value.set({ unexpected: true });

      await expect.poll(read).toBe('');
    },
  );

  it('counts with the arrow keys and never goes below nothing', async () => {
    const changed = edit(QuantityFormInput, 1);
    const field = await screen.findByRole('spinbutton');

    await userEvent.type(field, '{ArrowUp}');
    expect(changed).toHaveBeenLastCalledWith(2);

    await userEvent.type(field, '{ArrowDown}{ArrowDown}{ArrowDown}');
    expect(changed).toHaveBeenLastCalledWith(0);
  });

  it('filters by how many somebody needs', async () => {
    const changed = edit(QuantityFilter, { min: 11 });

    await userEvent.click(await screen.findByRole('button', { name: 'More' }));
    expect(changed).toHaveBeenLastCalledWith({ min: 12 });

    await userEvent.clear(screen.getByRole('spinbutton'));
    expect(changed).toHaveBeenLastCalledWith(undefined);
  });

  it('lets the market say what is counted', async () => {
    const changed = edit(QuantitySettings);

    await userEvent.type(
      await screen.findByLabelText('What is counted'),
      'pairs',
    );

    expect(changed).toHaveBeenLastCalledWith({ ...attribute, unit: 'pairs' });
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
