import { Type, inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { DimensionsDisplay } from './dimensions-display/dimensions-display';
import { DimensionsCardLabel } from './dimensions-card-label/dimensions-card-label';
import { DimensionsFilter } from './dimensions-filter/dimensions-filter';
import { DimensionsFormInput } from './dimensions-form-input/dimensions-form-input';
import { DimensionsComparisonCell } from './dimensions-comparison-cell/dimensions-comparison-cell';
import { DimensionsTableCell } from './dimensions-table-cell/dimensions-table-cell';
import { DimensionsSettings } from './dimensions-settings/dimensions-settings';

const attribute: AttributeDefinition = {
  name: 'dimensions',
  label: 'Dimensions',
  type: 'dimensions',
};

describe('fields/dimensions', () => {
  it.each([
    [
      { width: 60, height: 180.5, depth: 40, unit: 'cm' },
      'Width60 cmHeight180.5 cmDepth40 cm',
    ],
    [{ width: 30, height: 20 }, 'Width30 cmHeight20 cm'],
  ])('writes %j as %j', async (value, text) => {
    const { read } = show(DimensionsDisplay, value);

    await expect.poll(read).toBe(text);
  });

  it.each([
    [{ width: 60 }],
    [{ width: 0, height: 180 }],
    [{ width: '60', height: '180' }],
    ['60 × 180 cm'],
    [null],
  ])('shows nothing instead of %j', async (wrong) => {
    const { read, value } = show(DimensionsDisplay, {
      width: 60,
      height: 180.5,
      depth: 40,
      unit: 'cm',
    });
    await expect.poll(read).toBe('Width60 cmHeight180.5 cmDepth40 cm');

    value.set(wrong);

    await expect.poll(read).toBe('');
  });

  it.each([
    [
      'card label',
      DimensionsCardLabel,
      { width: 60, height: 180, depth: 40, unit: 'cm' },
      '60 × 180 × 40 cm',
    ],
    [
      'table cell',
      DimensionsTableCell,
      { width: 8, height: 10, unit: 'in' },
      '8 × 10 in',
    ],
    [
      'comparison cell',
      DimensionsComparisonCell,
      { width: 0.6, height: 1.8, unit: 'm' },
      '60 × 180 cm',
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

  it('filters from a smallest to a largest value', async () => {
    const changed = edit(DimensionsFilter);

    await userEvent.type(await screen.findByLabelText(/Width from/), '40');
    await userEvent.type(screen.getByLabelText(/Width to/), '80');
    await userEvent.tab();
    expect(changed).toHaveBeenLastCalledWith({ min: 40, max: 80 });

    await userEvent.clear(screen.getByLabelText(/Width from/));
    await userEvent.clear(screen.getByLabelText(/Width to/));
    await userEvent.tab();
    expect(changed).toHaveBeenLastCalledWith(undefined);
  });

  it('waits for a width and a height', async () => {
    const changed = edit(DimensionsFormInput, undefined, { unit: 'mm' });

    await userEvent.type(
      await screen.findByRole('spinbutton', { name: 'Width' }),
      '60',
    );
    expect(changed).toHaveBeenLastCalledWith(undefined);
    await userEvent.type(
      screen.getByRole('spinbutton', { name: 'Height' }),
      '180',
    );
    expect(changed).toHaveBeenLastCalledWith({
      width: 60,
      height: 180,
      unit: 'mm',
    });

    await userEvent.type(
      screen.getByRole('spinbutton', { name: 'Depth' }),
      '40',
    );
    await userEvent.selectOptions(screen.getByLabelText('Unit'), 'cm');
    expect(changed).toHaveBeenLastCalledWith({
      width: 60,
      height: 180,
      depth: 40,
      unit: 'cm',
    });
  });

  it('lets the market choose what it measures in', async () => {
    const changed = edit(DimensionsSettings);

    await userEvent.selectOptions(await screen.findByLabelText('Unit'), 'in');

    expect(changed).toHaveBeenLastCalledWith({ ...attribute, unit: 'in' });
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
