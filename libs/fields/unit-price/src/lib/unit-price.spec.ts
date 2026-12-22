import { Type, inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { UnitPriceDisplay } from './unit-price-display/unit-price-display';
import { UnitPriceCardLabel } from './unit-price-card-label/unit-price-card-label';
import { UnitPriceFilter } from './unit-price-filter/unit-price-filter';
import { UnitPriceFormInput } from './unit-price-form-input/unit-price-form-input';
import { UnitPriceComparisonCell } from './unit-price-comparison-cell/unit-price-comparison-cell';
import { UnitPriceTableCell } from './unit-price-table-cell/unit-price-table-cell';
import { UnitPriceSettings } from './unit-price-settings/unit-price-settings';

const attribute: AttributeDefinition = {
  name: 'unit-price',
  label: 'Unit price',
  type: 'unit-price',
};

describe('fields/unit-price', () => {
  it.each([
    [{ amount: 3.5, currency: 'EUR', per: 'kg' }, '€3.50 / kg'],
    [
      { amount: 0.45, currency: 'EUR', per: '100 g' },
      '€0.45 / 100 g (€4.50 / kg)',
    ],
  ])('writes %j as %j', async (value, text) => {
    const { read } = show(UnitPriceDisplay, value);

    await expect.poll(read).toBe(text);
  });

  it.each([
    [3.5],
    [{ amount: 3.5, currency: 'EUR' }],
    [{ amount: 3.5, currency: '€', per: 'kg' }],
    [null],
  ])('shows nothing instead of %j', async (wrong) => {
    const { read, value } = show(UnitPriceDisplay, {
      amount: 3.5,
      currency: 'EUR',
      per: 'kg',
    });
    await expect.poll(read).toBe('€3.50 / kg');

    value.set(wrong);

    await expect.poll(read).toBe('');
  });

  it.each([
    [
      'card label',
      UnitPriceCardLabel,
      { amount: 2, currency: 'EUR', per: 'piece' },
      '€2 / piece',
    ],
    [
      'table cell',
      UnitPriceTableCell,
      { amount: 0.45, currency: 'EUR', per: '100 g' },
      '€0.45 / 100 g',
    ],
    [
      'comparison cell',
      UnitPriceComparisonCell,
      { amount: 0.45, currency: 'EUR', per: '100 g' },
      '€4.50 / kg',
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

  it('asks what the price is for', async () => {
    const changed = edit(UnitPriceFormInput);

    await userEvent.type(await screen.findByRole('spinbutton'), '3.5');
    await userEvent.selectOptions(screen.getByLabelText('For how much'), 'l');

    expect(changed).toHaveBeenLastCalledWith({
      amount: 3.5,
      currency: 'EUR',
      per: 'l',
    });
  });

  it('offers only the amounts of the market', async () => {
    edit(UnitPriceFormInput, undefined, { options: ['bunch', 'crate'] });

    const select = await screen.findByLabelText('For how much');
    await expect
      .poll(() =>
        within(select)
          .queryAllByRole('option')
          .map((one) => one.textContent.trim()),
      )
      .toEqual(['per bunch', 'per crate']);
  });

  it('filters from a smallest to a largest value', async () => {
    const changed = edit(UnitPriceFilter);

    await userEvent.type(await screen.findByLabelText(/From/), '2');
    await userEvent.type(screen.getByLabelText(/To/), '5');
    await userEvent.tab();
    expect(changed).toHaveBeenLastCalledWith({ min: 2, max: 5 });

    await userEvent.clear(screen.getByLabelText(/From/));
    await userEvent.clear(screen.getByLabelText(/To/));
    await userEvent.tab();
    expect(changed).toHaveBeenLastCalledWith(undefined);
  });

  it('lets the market write the list', async () => {
    const changed = edit(UnitPriceSettings, undefined, { options: ['kg'] });

    await userEvent.type(
      await screen.findByRole('textbox', {
        name: 'Amounts sellers can choose',
      }),
      'bunch{Enter}',
    );

    expect(changed).toHaveBeenLastCalledWith(
      expect.objectContaining({ options: ['kg', 'bunch'] }),
    );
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
