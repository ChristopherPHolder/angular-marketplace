import { Type, inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { RecurringPriceDisplay } from './recurring-price-display/recurring-price-display';
import { RecurringPriceCardLabel } from './recurring-price-card-label/recurring-price-card-label';
import { RecurringPriceFilter } from './recurring-price-filter/recurring-price-filter';
import { RecurringPriceFormInput } from './recurring-price-form-input/recurring-price-form-input';
import { RecurringPriceComparisonCell } from './recurring-price-comparison-cell/recurring-price-comparison-cell';
import { RecurringPriceTableCell } from './recurring-price-table-cell/recurring-price-table-cell';
import { RecurringPriceSettings } from './recurring-price-settings/recurring-price-settings';

const attribute: AttributeDefinition = {
  name: 'recurring-price',
  label: 'Recurring price',
  type: 'recurring-price',
};

describe('fields/recurring-price', () => {
  it.each([
    [
      { amount: 12, currency: 'EUR', every: 'month' },
      '€12 per month That is €144 a year',
    ],
    [{ amount: 99, currency: 'EUR', every: 'year' }, '€99 per year'],
  ])('writes %j as %j', async (value, text) => {
    const { read } = show(RecurringPriceDisplay, value);

    await expect.poll(read).toBe(text);
  });

  it.each([
    [12],
    [{ amount: 12, currency: 'EUR' }],
    [{ amount: 12, currency: 'EUR', every: 'moon' }],
    [null],
  ])('shows nothing instead of %j', async (wrong) => {
    const { read, value } = show(RecurringPriceDisplay, {
      amount: 12,
      currency: 'EUR',
      every: 'month',
    });
    await expect.poll(read).toBe('€12 per month That is €144 a year');

    value.set(wrong);

    await expect.poll(read).toBe('');
  });

  it.each([
    [
      'card label',
      RecurringPriceCardLabel,
      { amount: 950, currency: 'EUR', every: 'month' },
      '€950 per month',
    ],
    [
      'table cell',
      RecurringPriceTableCell,
      { amount: 30, currency: 'EUR', every: 'week' },
      '€30 per week',
    ],
    [
      'comparison cell',
      RecurringPriceComparisonCell,
      { amount: 30, currency: 'EUR', every: 'week' },
      '€130 per month',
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

  it('asks how often it is paid, by the month unless told otherwise', async () => {
    const changed = edit(RecurringPriceFormInput);

    await userEvent.type(await screen.findByRole('spinbutton'), '12');
    expect(changed).toHaveBeenLastCalledWith({
      amount: 12,
      currency: 'EUR',
      every: 'month',
    });

    await userEvent.selectOptions(screen.getByLabelText('How often'), 'year');
    expect(changed).toHaveBeenLastCalledWith({
      amount: 12,
      currency: 'EUR',
      every: 'year',
    });
  });

  it('filters from a smallest to a largest value', async () => {
    const changed = edit(RecurringPriceFilter);

    await userEvent.type(await screen.findByLabelText(/From/), '500');
    await userEvent.type(screen.getByLabelText(/To/), '900');
    await userEvent.tab();
    expect(changed).toHaveBeenLastCalledWith({ min: 500, max: 900 });

    await userEvent.clear(screen.getByLabelText(/From/));
    await userEvent.clear(screen.getByLabelText(/To/));
    await userEvent.tab();
    expect(changed).toHaveBeenLastCalledWith(undefined);
  });

  it('lets the market leave out periods', async () => {
    const changed = edit(RecurringPriceSettings);

    await userEvent.click(await screen.findByLabelText('per day'));
    await userEvent.click(screen.getByLabelText('per week'));

    expect(changed).toHaveBeenLastCalledWith({
      ...attribute,
      options: ['month', 'quarter', 'year'],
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
