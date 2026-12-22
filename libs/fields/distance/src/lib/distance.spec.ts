import { Type, inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { DistanceDisplay } from './distance-display/distance-display';
import { DistanceCardLabel } from './distance-card-label/distance-card-label';
import { DistanceFilter } from './distance-filter/distance-filter';
import { DistanceFormInput } from './distance-form-input/distance-form-input';
import { DistanceComparisonCell } from './distance-comparison-cell/distance-comparison-cell';
import { DistanceTableCell } from './distance-table-cell/distance-table-cell';
import { DistanceSettings } from './distance-settings/distance-settings';

const attribute: AttributeDefinition = {
  name: 'distance',
  label: 'Distance',
  type: 'distance',
};

describe('fields/distance', () => {
  it.each([
    [{ value: 350, unit: 'm' }, '350 m 5 min on foot', {}],
    [12.5, '12.5 km', {}],
    [3, '3 mi', { unit: 'mi' }],
  ])('writes %j as %j', async (value, text, changes) => {
    const { read } = show(DistanceDisplay, value, changes);

    await expect.poll(read).toBe(text);
  });

  it.each([[-1], ['around the corner'], [{ value: 3, unit: 'l' }], [null]])(
    'shows nothing instead of %j',
    async (wrong) => {
      const { read, value } = show(DistanceDisplay, { value: 350, unit: 'm' });
      await expect.poll(read).toBe('350 m 5 min on foot');

      value.set(wrong);

      await expect.poll(read).toBe('');
    },
  );

  it.each([
    ['card label', DistanceCardLabel, 2.5, '2.5 km away'],
    ['table cell', DistanceTableCell, { value: 350, unit: 'm' }, '350 m'],
    [
      'comparison cell',
      DistanceComparisonCell,
      { value: 350, unit: 'm' },
      '0.35 km',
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

  it('keeps the number when somebody corrects the unit', async () => {
    const changed = edit(DistanceFormInput, { value: 350, unit: 'km' });

    await userEvent.selectOptions(await screen.findByLabelText('Unit'), 'm');

    expect(changed).toHaveBeenLastCalledWith({ value: 350, unit: 'm' });
  });

  it('takes a number in the unit of the attribute', async () => {
    const changed = edit(DistanceFormInput, undefined, { unit: 'km' });

    await userEvent.type(await screen.findByRole('spinbutton'), '12');
    expect(changed).toHaveBeenLastCalledWith({ value: 12, unit: 'km' });

    await userEvent.clear(screen.getByRole('spinbutton'));
    expect(changed).toHaveBeenLastCalledWith(undefined);
  });

  it('filters by "Within 10 km"', async () => {
    const changed = edit(DistanceFilter);

    await userEvent.click(
      await screen.findByRole('radio', { name: /^Within\s10\skm$/ }),
    );
    expect(changed).toHaveBeenLastCalledWith({ max: 10 });

    await userEvent.click(screen.getByRole('radio', { name: 'Any' }));
    expect(changed).toHaveBeenLastCalledWith(undefined);
  });

  it('lets the market choose the unit', async () => {
    const changed = edit(DistanceSettings);

    await userEvent.selectOptions(await screen.findByLabelText('Unit'), 'mi');

    expect(changed).toHaveBeenLastCalledWith({ ...attribute, unit: 'mi' });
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
