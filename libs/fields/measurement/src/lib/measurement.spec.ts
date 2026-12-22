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
    [{ value: 1.2, unit: 'kg' }, '1.2 kg (2.65 lb)', {}],
    [{ value: 8, unit: 'oz' }, '8 oz (227 g)', {}],
    [{ value: 0.75, unit: 'l' }, '750 ml (25.4 fl oz)', {}],
    [{ value: 1, unit: 'gal' }, '1 gal (3.79 l)', {}],
    [
      40,
      '40 kg (88.2 lb)Takes two people to carry',
      {
        unit: 'kg',
        settings: {
          note: 'Takes two people to carry',
          noteFrom: 25,
          noteTo: 100,
        },
      },
    ],
    [
      { value: 900, unit: 'g' },
      '900 g (1.98 lb)',
      {
        unit: 'kg',
        settings: {
          note: 'Takes two people to carry',
          noteFrom: 25,
          noteTo: 100,
        },
      },
    ],
    [
      { value: 350, unit: 'm' },
      '350 m 5 min on foot',
      { settings: { away: true } },
    ],
    [12.5, '12.5 km', { unit: 'km', settings: { away: true } }],
  ])('writes %j as %j', async (value, text, changes) => {
    const { read } = show(MeasurementDisplay, value, changes);

    await expect.poll(read).toBe(text);
  });

  it.each([
    ['82 m²'],
    [{ value: '82', unit: 'm²' }],
    [{ unit: 'm²' }],
    [{ value: -2, unit: 'kg' }],
    [null],
  ])('shows nothing instead of %j', async (wrong) => {
    const { read, value } = show(MeasurementDisplay, 82, { unit: 'm²' });
    await expect.poll(read).toBe('82 m² (883 ft²)');

    value.set(wrong);

    await expect.poll(read).toBe('');
  });

  it.each([
    [
      'card label',
      MeasurementCardLabel,
      { value: 82, unit: 'm²' },
      '82 m²',
      {},
    ],
    [
      'card label',
      MeasurementCardLabel,
      2.5,
      '2.5 km away',
      { unit: 'km', settings: { away: true } },
    ],
    [
      'table cell',
      MeasurementTableCell,
      { value: 1250, unit: 'm2' },
      '1,250 m²',
      {},
    ],
    [
      'comparison cell',
      MeasurementComparisonCell,
      { value: 0.5, unit: 'ha' },
      '0.5 ha',
      {},
    ],
    [
      'comparison cell',
      MeasurementComparisonCell,
      { value: 900, unit: 'g' },
      '0.9 kg',
      {},
    ],
    [
      'comparison cell',
      MeasurementComparisonCell,
      { value: 330, unit: 'ml' },
      '0.33 l',
      {},
    ],
    [
      'comparison cell',
      MeasurementComparisonCell,
      { value: 350, unit: 'm' },
      '0.35 km',
      { unit: 'km' },
    ],
  ])(
    'fits into a %s, and leaves it empty without a value',
    async (_, component, start, text, changes) => {
      const { read, value } = show(component, start, changes);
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

  it('keeps the number when somebody corrects kilograms to grams', async () => {
    const changed = edit(
      MeasurementFormInput,
      { value: 900, unit: 'kg' },
      { unit: 'kg' },
    );

    await userEvent.selectOptions(await screen.findByLabelText('Unit'), 'g');

    expect(changed).toHaveBeenLastCalledWith({ value: 900, unit: 'g' });
    expect(screen.queryByRole('option', { name: 'km' })).toBeNull();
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

  it('filters by "Within 10 km"', async () => {
    const changed = edit(MeasurementFilter, undefined, {
      unit: 'km',
      settings: { away: true },
    });

    await userEvent.click(
      await screen.findByRole('radio', { name: /^Within\s10\skm$/ }),
    );
    expect(changed).toHaveBeenLastCalledWith({ max: 10 });

    await userEvent.click(screen.getByRole('radio', { name: 'Any' }));
    expect(changed).toHaveBeenLastCalledWith(undefined);
  });

  it('takes any unit a market needs', async () => {
    const changed = edit(MeasurementSettings);

    await userEvent.type(await screen.findByLabelText('Unit'), 'dB');

    expect(changed).toHaveBeenLastCalledWith({ ...attribute, unit: 'dB' });
  });

  it('lets the market say something from a number on', async () => {
    const changed = edit(MeasurementSettings, undefined, { unit: 'kg' });

    await userEvent.type(
      await screen.findByLabelText('Say something from a number on'),
      'Heavy',
    );
    await userEvent.type(await screen.findByLabelText('From'), '25');
    await userEvent.tab();

    expect(changed).toHaveBeenLastCalledWith({
      ...attribute,
      unit: 'kg',
      settings: { note: 'Heavy', noteFrom: 25 },
    });
  });

  it('lets the market say that it is a way to go', async () => {
    const changed = edit(MeasurementSettings);

    await userEvent.click(
      await screen.findByLabelText('It says how far away something is'),
    );

    expect(changed).toHaveBeenLastCalledWith({
      ...attribute,
      settings: { away: true },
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
