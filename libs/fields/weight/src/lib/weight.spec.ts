import { Type, inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { WeightDisplay } from './weight-display/weight-display';
import { WeightCardLabel } from './weight-card-label/weight-card-label';
import { WeightFilter } from './weight-filter/weight-filter';
import { WeightFormInput } from './weight-form-input/weight-form-input';
import { WeightComparisonCell } from './weight-comparison-cell/weight-comparison-cell';
import { WeightTableCell } from './weight-table-cell/weight-table-cell';
import { WeightSettings } from './weight-settings/weight-settings';

const attribute: AttributeDefinition = {
  name: 'weight',
  label: 'Weight',
  type: 'weight',
};

describe('fields/weight', () => {
  it.each([
    [{ value: 1.2, unit: 'kg' }, '1.2 kg (2.65 lb)'],
    [40, '40 kg (88.2 lb)Takes two people to carry'],
    [{ value: 8, unit: 'oz' }, '8 oz (227 g)'],
  ])('writes %j as %j', async (value, text) => {
    const { read } = show(WeightDisplay, value);

    await expect.poll(read).toBe(text);
  });

  it.each([[-2], ['3 kg'], [{ value: 3, unit: 'stone' }], [null]])(
    'shows nothing instead of %j',
    async (wrong) => {
      const { read, value } = show(WeightDisplay, { value: 1.2, unit: 'kg' });
      await expect.poll(read).toBe('1.2 kg (2.65 lb)');

      value.set(wrong);

      await expect.poll(read).toBe('');
    },
  );

  it.each([
    ['card label', WeightCardLabel, { value: 1.2, unit: 'kg' }, '1.2 kg'],
    ['table cell', WeightTableCell, { value: 900, unit: 'g' }, '900 g'],
    [
      'comparison cell',
      WeightComparisonCell,
      { value: 900, unit: 'g' },
      '0.9 kg',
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
    const changed = edit(WeightFormInput, { value: 900, unit: 'kg' });

    await userEvent.selectOptions(await screen.findByLabelText('Unit'), 'g');

    expect(changed).toHaveBeenLastCalledWith({ value: 900, unit: 'g' });
  });

  it('takes a number in the unit of the attribute', async () => {
    const changed = edit(WeightFormInput, undefined, { unit: 'g' });

    await userEvent.type(await screen.findByRole('spinbutton'), '350');
    expect(changed).toHaveBeenLastCalledWith({ value: 350, unit: 'g' });

    await userEvent.clear(screen.getByRole('spinbutton'));
    expect(changed).toHaveBeenLastCalledWith(undefined);
  });

  it('filters from a smallest to a largest value', async () => {
    const changed = edit(WeightFilter);

    await userEvent.type(await screen.findByLabelText(/At least/), '1');
    await userEvent.type(screen.getByLabelText(/At most/), '20');
    await userEvent.tab();
    expect(changed).toHaveBeenLastCalledWith({ min: 1, max: 20 });

    await userEvent.clear(screen.getByLabelText(/At least/));
    await userEvent.clear(screen.getByLabelText(/At most/));
    await userEvent.tab();
    expect(changed).toHaveBeenLastCalledWith(undefined);
  });

  it('lets the market choose the unit', async () => {
    const changed = edit(WeightSettings);

    await userEvent.selectOptions(await screen.findByLabelText('Unit'), 'lb');

    expect(changed).toHaveBeenLastCalledWith({ ...attribute, unit: 'lb' });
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
