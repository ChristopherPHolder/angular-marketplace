import { Type, inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { AgeRangeDisplay } from './age-range-display/age-range-display';
import { AgeRangeCardLabel } from './age-range-card-label/age-range-card-label';
import { AgeRangeFilter } from './age-range-filter/age-range-filter';
import { AgeRangeFormInput } from './age-range-form-input/age-range-form-input';
import { AgeRangeComparisonCell } from './age-range-comparison-cell/age-range-comparison-cell';
import { AgeRangeTableCell } from './age-range-table-cell/age-range-table-cell';
import { AgeRangeSettings } from './age-range-settings/age-range-settings';

const attribute: AttributeDefinition = {
  name: 'age-range',
  label: 'Age range',
  type: 'age-range',
};

describe('fields/age-range', () => {
  it.each([
    [{ from: 3, to: 12 }, '3–12 years'],
    [{ from: 18 }, 'from 18 years'],
    [{ to: 3 }, 'up to 3 years'],
    ['3+', 'from 3 years'],
    ['3 - 12', '3–12 years'],
  ])('writes %j as %j', async (value, text) => {
    const { read } = show(AgeRangeDisplay, value);

    await expect.poll(read).toBe(text);
  });

  it.each([
    ['adults'],
    [{ from: 12, to: 3 }],
    [{ from: '3' }],
    [-1],
    [null],
    [{}],
  ])('shows nothing instead of %j', async (wrong) => {
    const { read, value } = show(AgeRangeDisplay, { from: 3, to: 12 });
    await expect.poll(read).toBe('3–12 years');

    value.set(wrong);

    await expect.poll(read).toBe('');
  });

  it.each([
    ['card label', AgeRangeCardLabel, { from: 18 }, '18+'],
    ['table cell', AgeRangeTableCell, { to: 3 }, '0–3'],
    ['comparison cell', AgeRangeComparisonCell, 6, 'from 6 years'],
  ])(
    'fits into a %s, and leaves it empty without a value',
    async (_, component, start, text) => {
      const { read, value } = show(component, start);
      await expect.poll(read).toBe(text);

      value.set({ unexpected: true });

      await expect.poll(read).toBe('');
    },
  );

  it('finds what is suitable for an age', async () => {
    const changed = edit(AgeRangeFilter);

    await userEvent.type(await screen.findByLabelText('Age'), '6');
    await userEvent.tab();
    expect(changed).toHaveBeenLastCalledWith({ max: 6 });

    await userEvent.clear(screen.getByLabelText('Age'));
    await userEvent.tab();
    expect(changed).toHaveBeenLastCalledWith(undefined);
  });

  it('takes an age to start from, and one to end with if there is one', async () => {
    const changed = edit(AgeRangeFormInput);

    await userEvent.type(await screen.findByLabelText('From this age'), '6');
    expect(changed).toHaveBeenLastCalledWith({ from: 6 });

    await userEvent.type(screen.getByLabelText('Up to this age'), '1');
    await screen.findByText('This is younger than the first age');
    expect(changed).toHaveBeenLastCalledWith(undefined);

    await userEvent.type(screen.getByLabelText('Up to this age'), '2');
    expect(changed).toHaveBeenLastCalledWith({ from: 6, to: 12 });
  });

  it('sets up how the attribute is used', async () => {
    const changed = edit(AgeRangeSettings);

    await userEvent.click(
      await screen.findByLabelText('Let people filter by it'),
    );
    await userEvent.click(screen.getByLabelText('Show it on cards'));

    expect(changed).toHaveBeenLastCalledWith({
      ...attribute,
      filter: 'range',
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
