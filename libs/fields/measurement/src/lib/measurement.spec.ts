import { Type, inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { MeasurementDisplay } from './measurement-display/measurement-display';
import { MeasurementCardLabel } from './measurement-card-label/measurement-card-label';
import { MeasurementFilter } from './measurement-filter/measurement-filter';
import { MeasurementFormInput } from './measurement-form-input/measurement-form-input';
import { MeasurementComparisonCell } from './measurement-comparison-cell/measurement-comparison-cell';
import { MeasurementTableCell } from './measurement-table-cell/measurement-table-cell';
import { MeasurementSettings } from './measurement-settings/measurement-settings';

const attribute: AttributeDefinition = {
  name: 'measurement',
  label: 'Measurement',
  type: 'measurement',
};

describe('fields/measurement', () => {
  it.each([
    [82, '82 m² (883 ft²)', { unit: 'm²' }],
    [{ value: 6, unit: 'ft' }, '6 ft (1.83 m)', {}],
    [{ value: 42, unit: 'dB' }, '42 dB', {}],
  ])('writes %j as %j', async (value, text, changes) => {
    const { read } = show(MeasurementDisplay, value, changes);

    await expect.poll(read).toBe(text);
  });

  it.each([['82 m²'], [{ value: '82', unit: 'm²' }], [{ unit: 'm²' }], [null]])(
    'shows nothing instead of %j',
    async (wrong) => {
      const { read, value } = show(MeasurementDisplay, 82, { unit: 'm²' });
      await expect.poll(read).toBe('82 m² (883 ft²)');

      value.set(wrong);

      await expect.poll(read).toBe('');
    },
  );

  it.each([
    ['card label', MeasurementCardLabel, { value: 82, unit: 'm²' }, '82 m²'],
    [
      'table cell',
      MeasurementTableCell,
      { value: 1250, unit: 'm2' },
      '1,250 m²',
    ],
    [
      'comparison cell',
      MeasurementComparisonCell,
      { value: 0.5, unit: 'ha' },
      '0.5 ha',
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

  it('asks for the unit only when the market did not choose one', async () => {
    const changed = edit(MeasurementFormInput, undefined, { unit: 'm²' });

    await userEvent.type(await screen.findByRole('spinbutton'), '82');

    expect(screen.queryByLabelText('Unit')).toBeNull();
    expect(changed).toHaveBeenLastCalledWith({ value: 82, unit: 'm²' });
  });

  it('lets sellers choose the unit otherwise', async () => {
    const changed = edit(MeasurementFormInput, { value: 3, unit: 'm' });

    await userEvent.selectOptions(await screen.findByLabelText('Unit'), 'cm');

    expect(changed).toHaveBeenLastCalledWith({ value: 3, unit: 'cm' });
  });

  it('filters from a smallest to a largest value', async () => {
    const changed = edit(MeasurementFilter);

    await userEvent.type(await screen.findByLabelText(/From/), '60');
    await userEvent.type(screen.getByLabelText(/To/), '100');
    await userEvent.tab();
    expect(changed).toHaveBeenLastCalledWith({ min: 60, max: 100 });

    await userEvent.clear(screen.getByLabelText(/From/));
    await userEvent.clear(screen.getByLabelText(/To/));
    await userEvent.tab();
    expect(changed).toHaveBeenLastCalledWith(undefined);
  });

  it('takes any unit a market needs', async () => {
    const changed = edit(MeasurementSettings);

    await userEvent.type(await screen.findByLabelText('Unit'), 'dB');

    expect(changed).toHaveBeenLastCalledWith({ ...attribute, unit: 'dB' });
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
