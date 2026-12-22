import { Type, inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { VolumeDisplay } from './volume-display/volume-display';
import { VolumeCardLabel } from './volume-card-label/volume-card-label';
import { VolumeFilter } from './volume-filter/volume-filter';
import { VolumeFormInput } from './volume-form-input/volume-form-input';
import { VolumeComparisonCell } from './volume-comparison-cell/volume-comparison-cell';
import { VolumeTableCell } from './volume-table-cell/volume-table-cell';
import { VolumeSettings } from './volume-settings/volume-settings';

const attribute: AttributeDefinition = {
  name: 'volume',
  label: 'Volume',
  type: 'volume',
};

describe('fields/volume', () => {
  it.each([
    [{ value: 0.75, unit: 'l' }, '750 ml (25.4 fl oz)'],
    [40, '40 l (10.6 gal)'],
    [{ value: 1, unit: 'gal' }, '1 gal (3.79 l)'],
  ])('writes %j as %j', async (value, text) => {
    const { read } = show(VolumeDisplay, value);

    await expect.poll(read).toBe(text);
  });

  it.each([[-1], ['a lot'], [{ value: 3, unit: 'kg' }], [null]])(
    'shows nothing instead of %j',
    async (wrong) => {
      const { read, value } = show(VolumeDisplay, { value: 0.75, unit: 'l' });
      await expect.poll(read).toBe('750 ml (25.4 fl oz)');

      value.set(wrong);

      await expect.poll(read).toBe('');
    },
  );

  it.each([
    ['card label', VolumeCardLabel, { value: 0.5, unit: 'l' }, '500 ml'],
    ['table cell', VolumeTableCell, { value: 2, unit: 'm3' }, '2 m³'],
    [
      'comparison cell',
      VolumeComparisonCell,
      { value: 330, unit: 'ml' },
      '0.33 l',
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
    const changed = edit(VolumeFormInput, { value: 330, unit: 'l' });

    await userEvent.selectOptions(await screen.findByLabelText('Unit'), 'ml');

    expect(changed).toHaveBeenLastCalledWith({ value: 330, unit: 'ml' });
  });

  it('takes a number in the unit of the attribute', async () => {
    const changed = edit(VolumeFormInput, undefined, { unit: 'l' });

    await userEvent.type(await screen.findByRole('spinbutton'), '45');
    expect(changed).toHaveBeenLastCalledWith({ value: 45, unit: 'l' });

    await userEvent.clear(screen.getByRole('spinbutton'));
    expect(changed).toHaveBeenLastCalledWith(undefined);
  });

  it('filters from a smallest to a largest value', async () => {
    const changed = edit(VolumeFilter);

    await userEvent.type(await screen.findByLabelText(/At least/), '30');
    await userEvent.type(screen.getByLabelText(/At most/), '60');
    await userEvent.tab();
    expect(changed).toHaveBeenLastCalledWith({ min: 30, max: 60 });

    await userEvent.clear(screen.getByLabelText(/At least/));
    await userEvent.clear(screen.getByLabelText(/At most/));
    await userEvent.tab();
    expect(changed).toHaveBeenLastCalledWith(undefined);
  });

  it('lets the market choose the unit', async () => {
    const changed = edit(VolumeSettings);

    await userEvent.selectOptions(await screen.findByLabelText('Unit'), 'm3');

    expect(changed).toHaveBeenLastCalledWith({ ...attribute, unit: 'm3' });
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
