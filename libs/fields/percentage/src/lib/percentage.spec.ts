import { Type, inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { fireEvent, screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { PercentageDisplay } from './percentage-display/percentage-display';
import { PercentageCardLabel } from './percentage-card-label/percentage-card-label';
import { PercentageFilter } from './percentage-filter/percentage-filter';
import { PercentageFormInput } from './percentage-form-input/percentage-form-input';
import { PercentageComparisonCell } from './percentage-comparison-cell/percentage-comparison-cell';
import { PercentageTableCell } from './percentage-table-cell/percentage-table-cell';
import { PercentageSettings } from './percentage-settings/percentage-settings';

const attribute: AttributeDefinition = {
  name: 'percentage',
  label: 'Percentage',
  type: 'percentage',
};

describe('fields/percentage', () => {
  it.each([
    [40, '40%'],
    [12.5, '12.5%'],
    ['80 %', '80%'],
    [0, '0%'],
    [-3, '-3%'],
  ])('writes %j as %j', async (value, text) => {
    const { read } = show(PercentageDisplay, value);

    await expect.poll(read).toBe(text);
  });

  it.each([['half'], [null], [[40]], [Infinity]])(
    'shows nothing instead of %j',
    async (wrong) => {
      const { read, value } = show(PercentageDisplay, 40);
      await expect.poll(read).toBe('40%');

      value.set(wrong);

      await expect.poll(read).toBe('');
    },
  );

  it.each([
    ['card label', PercentageCardLabel, 40, '40%'],
    ['table cell', PercentageTableCell, 99.94, '99.9%'],
    ['comparison cell', PercentageComparisonCell, 40, '40%'],
  ])(
    'fits into a %s, and leaves it empty without a value',
    async (_, component, start, text) => {
      const { read, value } = show(component, start);
      await expect.poll(read).toBe(text);

      value.set({ unexpected: true });

      await expect.poll(read).toBe('');
    },
  );

  it('takes percent, not a fraction', async () => {
    const changed = edit(PercentageFormInput);

    await userEvent.type(await screen.findByRole('spinbutton'), '12.5');

    expect(changed).toHaveBeenLastCalledWith(12.5);
  });

  it('filters by the least it has to be', async () => {
    const changed = edit(PercentageFilter);
    const slider = await screen.findByRole('slider', { name: 'Percentage' });
    expect(slider.getAttribute('aria-valuetext')).toBe('Any');

    fireEvent.input(slider, { target: { value: '40' } });
    fireEvent.change(slider);
    expect(changed).toHaveBeenLastCalledWith({ min: 40 });
    await expect
      .poll(() => slider.getAttribute('aria-valuetext'))
      .toBe('At least 40%');

    fireEvent.input(slider, { target: { value: '0' } });
    fireEvent.change(slider);
    expect(changed).toHaveBeenLastCalledWith(undefined);
  });

  it('sets up how the attribute is used', async () => {
    const changed = edit(PercentageSettings);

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
