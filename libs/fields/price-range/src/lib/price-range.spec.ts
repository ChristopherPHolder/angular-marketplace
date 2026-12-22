import { Type, inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { PriceRangeDisplay } from './price-range-display/price-range-display';
import { PriceRangeCardLabel } from './price-range-card-label/price-range-card-label';
import { PriceRangeFilter } from './price-range-filter/price-range-filter';
import { PriceRangeFormInput } from './price-range-form-input/price-range-form-input';
import { PriceRangeComparisonCell } from './price-range-comparison-cell/price-range-comparison-cell';
import { PriceRangeTableCell } from './price-range-table-cell/price-range-table-cell';
import { PriceRangeSettings } from './price-range-settings/price-range-settings';

const attribute: AttributeDefinition = {
  name: 'price-range',
  label: 'Price range',
  type: 'price-range',
};

describe('fields/price-range', () => {
  it.each([
    [{ amount: 20, to: 40, currency: 'EUR' }, '€20 – €40'],
    [{ amount: 40, to: 20, currency: 'EUR' }, '€20 – €40'],
    [{ amount: 35, currency: 'EUR' }, 'from €35'],
    [{ amount: 35, to: 35, currency: 'EUR' }, '€35'],
  ])('writes %j as %j', async (value, text) => {
    const { read } = show(PriceRangeDisplay, value);

    await expect.poll(read).toBe(text);
  });

  it.each([20, { to: 40, currency: 'EUR' }, { amount: 20, to: 40 }, null])(
    'shows nothing instead of %j',
    async (wrong) => {
      const { read, value } = show(PriceRangeDisplay, {
        amount: 20,
        to: 40,
        currency: 'EUR',
      });
      await expect.poll(read).toBe('€20 – €40');

      value.set(wrong);

      await expect.poll(read).toBe('');
    },
  );

  it.each([
    [
      'card label',
      PriceRangeCardLabel,
      { amount: 20, to: 40, currency: 'EUR' },
      'from €20',
    ],
    [
      'table cell',
      PriceRangeTableCell,
      { amount: 20, to: 40, currency: 'USD' },
      '$20 – $40',
    ],
    [
      'comparison cell',
      PriceRangeComparisonCell,
      { amount: 20, currency: 'EUR' },
      'from €20',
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

  it('asks for the highest price too, but can do without', async () => {
    const changed = edit(PriceRangeFormInput);

    await userEvent.type(await screen.findByLabelText('Lowest price'), '20');
    expect(changed).toHaveBeenLastCalledWith({ amount: 20, currency: 'EUR' });

    await userEvent.type(screen.getByLabelText('Highest price'), '40');
    expect(changed).toHaveBeenLastCalledWith({
      amount: 20,
      to: 40,
      currency: 'EUR',
    });
  });

  it('leaves a price alone while another one is typed', async () => {
    edit(PriceRangeFormInput);

    await userEvent.type(await screen.findByLabelText('Lowest price'), '100');
    const highest = screen.getByLabelText<HTMLInputElement>('Highest price');
    await userEvent.type(highest, '150');

    await expect.poll(() => highest.value).toBe('150');
  });

  it('filters by a budget', async () => {
    const changed = edit(PriceRangeFilter);

    await userEvent.type(await screen.findByLabelText('At most'), '50');
    await userEvent.tab();
    expect(changed).toHaveBeenLastCalledWith({ max: 50 });

    await userEvent.clear(screen.getByLabelText('At most'));
    await userEvent.tab();
    expect(changed).toHaveBeenLastCalledWith(undefined);
  });

  it('lets the market choose another currency than its own', async () => {
    const changed = edit(PriceRangeSettings);

    await userEvent.selectOptions(
      await screen.findByLabelText('Currency'),
      'CHF',
    );

    expect(changed).toHaveBeenLastCalledWith({ ...attribute, unit: 'CHF' });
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
