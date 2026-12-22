import { Type, inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { EnergyClassDisplay } from './energy-class-display/energy-class-display';
import { EnergyClassCardLabel } from './energy-class-card-label/energy-class-card-label';
import { EnergyClassFilter } from './energy-class-filter/energy-class-filter';
import { EnergyClassFormInput } from './energy-class-form-input/energy-class-form-input';
import { EnergyClassComparisonCell } from './energy-class-comparison-cell/energy-class-comparison-cell';
import { EnergyClassTableCell } from './energy-class-table-cell/energy-class-table-cell';
import { EnergyClassSettings } from './energy-class-settings/energy-class-settings';

const attribute: AttributeDefinition = {
  name: 'energy-class',
  label: 'Energy class',
  type: 'energy-class',
};

describe('fields/energy-class', () => {
  it.each([
    ['B', 'ABCDEFG'],
    ['a++', 'A++ABCDEFG'],
  ])('writes %j as %j', async (value, text) => {
    const { read } = show(EnergyClassDisplay, value);

    await expect.poll(read).toBe(text);
  });

  it.each([['good'], ['Z'], [1], [null], [['A']]])(
    'shows nothing instead of %j',
    async (wrong) => {
      const { read, value } = show(EnergyClassDisplay, 'B');
      await expect.poll(read).toBe('ABCDEFG');

      value.set(wrong);

      await expect.poll(read).toBe('');
    },
  );

  it.each([
    ['card label', EnergyClassCardLabel, 'a', 'A'],
    ['table cell', EnergyClassTableCell, 'B', 'B'],
    ['comparison cell', EnergyClassComparisonCell, 'G', 'G'],
  ])(
    'fits into a %s, and leaves it empty without a value',
    async (_, component, start, text) => {
      const { read, value } = show(component, start);
      await expect.poll(read).toBe(text);

      value.set({ unexpected: true });

      await expect.poll(read).toBe('');
    },
  );

  it('says where the class is on the scale', async () => {
    show(EnergyClassDisplay, 'B');

    await screen.findByRole('img', {
      name: 'Energy class B, on a scale from A to G',
    });
  });

  it('asks for a class of the scale the market uses', async () => {
    const changed = edit(EnergyClassFormInput, undefined, {
      options: ['A+', 'A', 'B'],
    });

    await screen.findByRole('option', { name: 'A+' });
    await userEvent.selectOptions(screen.getByRole('combobox'), 'A+');

    expect(changed).toHaveBeenLastCalledWith('A+');
  });

  it('filters by a class and everything better', async () => {
    const changed = edit(EnergyClassFilter);

    await userEvent.click(
      await screen.findByRole('radio', { name: 'C or better' }),
    );
    expect(changed).toHaveBeenLastCalledWith(['A', 'B', 'C']);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Any class' }),
    );
    expect(changed).toHaveBeenLastCalledWith(undefined);
  });

  it('lets the market choose the scale for what it sells', async () => {
    const changed = edit(EnergyClassSettings);

    await userEvent.selectOptions(
      await screen.findByLabelText('Scale on the label'),
      'A+++ to D',
    );

    expect(changed).toHaveBeenLastCalledWith(
      expect.objectContaining({
        options: ['A+++', 'A++', 'A+', 'A', 'B', 'C', 'D'],
      }),
    );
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
