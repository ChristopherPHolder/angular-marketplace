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
    [{ amount: 1200, currency: 'EUR' }, '€1,200', {}],
    [{ amount: 60, currency: 'EUR', was: 80 }, '€60Before €80−25%', {}],
    [{ amount: 60, currency: 'EUR', was: 50 }, '€60', {}],
    [{ amount: 0, currency: 'USD' }, 'Free', {}],
    [
      { amount: 20, to: 40, currency: 'EUR' },
      '€20 – €40',
      { settings: { range: true } },
    ],
    [
      { amount: 40, to: 20, currency: 'EUR' },
      '€20 – €40',
      { settings: { range: true } },
    ],
    [
      { amount: 35, currency: 'EUR' },
      'from €35',
      { settings: { range: true } },
    ],
    [
      { amount: 35, to: 35, currency: 'EUR' },
      '€35',
      { settings: { range: true } },
    ],
    [{ amount: 3.5, currency: 'EUR', per: 'kg' }, '€3.50 / kg', {}],
    [
      { amount: 0.45, currency: 'EUR', per: '100 g' },
      '€0.45 / 100 g(€4.50 / kg)',
      {},
    ],
    [
      { amount: 12, currency: 'EUR', per: 'month' },
      '€12 per monthThat is €144 a year',
      {},
    ],
    [{ amount: 99, currency: 'EUR', per: 'year' }, '€99 per year', {}],
  ])('writes %j as %j', async (value, text, changes) => {
    const { read } = show(PriceDisplay, value, changes);

    await expect.poll(read).toBe(text);
  });

  it.each([
    [12],
    [{ amount: 12 }],
    [{ amount: '12', currency: 'EUR' }],
    [{ amount: 12, currency: 'euros' }],
    [{ amount: -1, currency: 'EUR' }],
    [{ to: 40, currency: 'EUR' }],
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
    [
      'card label',
      PriceCardLabel,
      { amount: 12.5, currency: 'EUR' },
      '€12.50',
      {},
    ],
    [
      'card label',
      PriceCardLabel,
      { amount: 20, to: 40, currency: 'EUR' },
      'from €20',
      {},
    ],
    [
      'card label',
      PriceCardLabel,
      { amount: 950, currency: 'EUR', per: 'month' },
      '€950 per month',
      {},
    ],
    [
      'table cell',
      PriceTableCell,
      { amount: 1200, currency: 'JPY' },
      '¥1,200',
      {},
    ],
    [
      'table cell',
      PriceTableCell,
      { amount: 20, to: 40, currency: 'USD' },
      '$20 – $40',
      {},
    ],
    [
      'table cell',
      PriceTableCell,
      { amount: 0.45, currency: 'EUR', per: '100 g' },
      '€0.45 / 100 g',
      {},
    ],
    [
      'comparison cell',
      PriceComparisonCell,
      { amount: 60, currency: 'EUR', was: 80 },
      '€60',
      {},
    ],
    [
      'comparison cell',
      PriceComparisonCell,
      { amount: 20, currency: 'EUR' },
      'from €20',
      { settings: { range: true } },
    ],
    [
      'comparison cell',
      PriceComparisonCell,
      { amount: 0.45, currency: 'EUR', per: '100 g' },
      '€4.50 / kg',
      {},
    ],
    [
      'comparison cell',
      PriceComparisonCell,
      { amount: 30, currency: 'EUR', per: 'week' },
      '€130 per month',
      {},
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

  it('asks for the highest price too, but can do without', async () => {
    const changed = edit(PriceFormInput, undefined, {
      settings: { range: true },
    });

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
    edit(PriceFormInput, undefined, { settings: { range: true } });

    await userEvent.type(await screen.findByLabelText('Lowest price'), '100');
    const highest = screen.getByLabelText<HTMLInputElement>('Highest price');
    await userEvent.type(highest, '150');

    await expect.poll(() => highest.value).toBe('150');
  });

  it('asks what the price is for, with the words of the market', async () => {
    const changed = edit(PriceFormInput, undefined, {
      settings: { per: ['kg', 'bunch'] },
    });

    await userEvent.selectOptions(
      await screen.findByLabelText('For how much'),
      'bunch',
    );
    expect(
      screen.getAllByRole('option').map((one) => one.textContent.trim()),
    ).toEqual(['per kg', 'per bunch']);
    await userEvent.type(screen.getByRole('spinbutton'), '3.5');

    expect(changed).toHaveBeenLastCalledWith({
      amount: 3.5,
      currency: 'EUR',
      per: 'bunch',
    });
  });

  it('does not ask when there is only one answer', async () => {
    const changed = edit(PriceFormInput, undefined, {
      settings: { per: ['month'] },
    });

    await userEvent.type(await screen.findByRole('spinbutton'), '12');

    expect(changed).toHaveBeenLastCalledWith({
      amount: 12,
      currency: 'EUR',
      per: 'month',
    });
    screen.getByText('per month');
    expect(screen.queryByRole('combobox')).toBeNull();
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

  it('filters what has several prices by a budget', async () => {
    const changed = edit(PriceFilter, undefined, { settings: { range: true } });

    await userEvent.type(await screen.findByLabelText('At most'), '50');
    await userEvent.tab();
    expect(changed).toHaveBeenLastCalledWith({ max: 50 });

    await userEvent.clear(screen.getByLabelText('At most'));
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

  it('lets the market say what a price is for', async () => {
    const changed = edit(PriceSettings, undefined, {
      settings: { per: ['kg'] },
    });

    await userEvent.type(
      await screen.findByRole('textbox', { name: 'What the price is for' }),
      'bunch{Enter}',
    );
    expect(changed).toHaveBeenLastCalledWith({
      ...attribute,
      ...{ settings: { per: ['kg', 'bunch'] } },
    });

    await userEvent.click(
      screen.getByLabelText('From a lowest to a highest price'),
    );
    expect(changed).toHaveBeenLastCalledWith({
      ...attribute,
      settings: { per: ['kg', 'bunch'], range: true },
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
