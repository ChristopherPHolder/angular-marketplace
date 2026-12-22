import { Type, inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { useMarket } from '@marketplace/core/configuration/testing';
import { PriceDisplay } from './price-display/price-display';
import { PriceCardLabel } from './price-card-label/price-card-label';
import { PriceFilter } from './price-filter/price-filter';
import { PriceFormInput } from './price-form-input/price-form-input';
import { PriceComparisonCell } from './price-comparison-cell/price-comparison-cell';
import { PriceTableCell } from './price-table-cell/price-table-cell';
import { PriceSettings } from './price-settings/price-settings';

const attribute: AttributeDefinition = {
  name: 'price',
  label: 'Price',
  type: 'price',
};

describe('fields/price', () => {
  it.each([
    [{ amount: 1200, currency: 'EUR' }, '€1,200'],
    [{ amount: 60, currency: 'EUR', was: 80 }, '€60Before €80−25%'],
    [{ amount: 60, currency: 'EUR', was: 50 }, '€60'],
    [{ amount: 0, currency: 'USD' }, 'Free'],
  ])('writes %j as %j', async (value, text) => {
    const { read } = show(PriceDisplay, value);

    await expect.poll(read).toBe(text);
  });

  it.each([
    [12],
    [{ amount: 12 }],
    [{ amount: '12', currency: 'EUR' }],
    [{ amount: 12, currency: 'euros' }],
    [{ amount: -1, currency: 'EUR' }],
    [null],
  ])('shows nothing instead of %j', async (wrong) => {
    const { read, value } = show(PriceDisplay, {
      amount: 1200,
      currency: 'EUR',
    });
    await expect.poll(read).toBe('€1,200');

    value.set(wrong);

    await expect.poll(read).toBe('');
  });

  it.each([
    ['card label', PriceCardLabel, { amount: 12.5, currency: 'EUR' }, '€12.50'],
    ['table cell', PriceTableCell, { amount: 1200, currency: 'JPY' }, '¥1,200'],
    [
      'comparison cell',
      PriceComparisonCell,
      { amount: 60, currency: 'EUR', was: 80 },
      '€60',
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

  it('puts a new price in the currency of the market', async () => {
    useMarket({ currency: 'CHF' });
    const changed = edit(PriceFormInput);

    await userEvent.type(await screen.findByRole('spinbutton'), '12.5');

    expect(changed).toHaveBeenLastCalledWith({ amount: 12.5, currency: 'CHF' });
  });

  it('keeps the currency a price was in', async () => {
    useMarket({ currency: 'CHF' });
    const changed = edit(PriceFormInput, { amount: 10, currency: 'SEK' });

    await userEvent.type(await screen.findByRole('spinbutton'), '0');

    expect(changed).toHaveBeenLastCalledWith({ amount: 100, currency: 'SEK' });
  });

  it('filters from a smallest to a largest value', async () => {
    const changed = edit(PriceFilter);

    await userEvent.type(await screen.findByLabelText(/From/), '20');
    await userEvent.type(screen.getByLabelText(/To/), '50.5');
    await userEvent.tab();
    expect(changed).toHaveBeenLastCalledWith({ min: 20, max: 50.5 });

    await userEvent.clear(screen.getByLabelText(/From/));
    await userEvent.clear(screen.getByLabelText(/To/));
    await userEvent.tab();
    expect(changed).toHaveBeenLastCalledWith(undefined);
  });

  it('lets the market choose another currency than its own', async () => {
    const changed = edit(PriceSettings);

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
