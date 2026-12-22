import { Type, inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { NutritionTableDisplay } from './nutrition-table-display/nutrition-table-display';
import { NutritionTableCardLabel } from './nutrition-table-card-label/nutrition-table-card-label';
import { NutritionTableFilter } from './nutrition-table-filter/nutrition-table-filter';
import { NutritionTableFormInput } from './nutrition-table-form-input/nutrition-table-form-input';
import { NutritionTableComparisonCell } from './nutrition-table-comparison-cell/nutrition-table-comparison-cell';
import { NutritionTableTableCell } from './nutrition-table-table-cell/nutrition-table-table-cell';
import { NutritionTableSettings } from './nutrition-table-settings/nutrition-table-settings';

const attribute: AttributeDefinition = {
  name: 'nutrition-table',
  label: 'Nutrition table',
  type: 'nutrition-table',
};

describe('fields/nutrition-table', () => {
  it.each([
    [
      { per: '100 g', energy: 250, fat: 3.5, saturates: 1, salt: 0 },
      'Nutrition per 100 g NutrientAmountDailyEnergy1,046 kJ / 250 kcal13% Fat 3.5 g 5% of which saturates 1 g 5% Salt 0 g 0%',
    ],
  ])('writes %j as %j', async (value, text) => {
    const { read } = show(NutritionTableDisplay, value);

    await expect.poll(read).toBe(text);
  });

  it.each([
    [{ per: '100 g' }],
    [{ energy: '250' }],
    [{ energy: -1 }],
    [250],
    [null],
    [[]],
  ])('shows nothing instead of %j', async (wrong) => {
    const { read, value } = show(NutritionTableDisplay, {
      per: '100 g',
      energy: 250,
      fat: 3.5,
      saturates: 1,
      salt: 0,
    });
    await expect
      .poll(read)
      .toBe(
        'Nutrition per 100 g NutrientAmountDailyEnergy1,046 kJ / 250 kcal13% Fat 3.5 g 5% of which saturates 1 g 5% Salt 0 g 0%',
      );

    value.set(wrong);

    await expect.poll(read).toBe('');
  });

  it.each([
    ['card label', NutritionTableCardLabel, { energy: 250 }, '250 kcal'],
    ['table cell', NutritionTableTableCell, { energy: 1250 }, '1,250 kcal'],
    [
      'comparison cell',
      NutritionTableComparisonCell,
      { energy: 250, protein: 8 },
      '250 kcalProtein 8 gper 100 g',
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

  it('is a table people can go through row by row', async () => {
    show(NutritionTableDisplay, { energy: 250, sugars: 30 });

    const row = await screen.findByRole('row', { name: /sugars/ });
    expect(within(row).getByRole('rowheader').textContent.trim()).toBe(
      'of which sugars',
    );
    expect(
      within(row)
        .getAllByRole('cell')
        .map((cell) => cell.textContent.trim()),
    ).toEqual(['30\u00a0g', '33%']);
  });

  it('filters out listings without one', async () => {
    const changed = edit(NutritionTableFilter);

    await userEvent.click(
      await screen.findByRole('switch', { name: 'Only with nutrition facts' }),
    );
    expect(changed).toHaveBeenLastCalledWith(true);

    await userEvent.click(
      screen.getByRole('switch', { name: 'Only with nutrition facts' }),
    );
    expect(changed).toHaveBeenLastCalledWith(undefined);
  });

  it('copies a label, with the decimals people type', async () => {
    const changed = edit(NutritionTableFormInput);
    const fat = await screen.findByLabelText<HTMLInputElement>('Fat in g');

    await userEvent.type(fat, '3,5');
    expect(changed).toHaveBeenLastCalledWith(undefined);
    await userEvent.type(screen.getByLabelText('Energy in kcal'), '250');
    await userEvent.selectOptions(
      screen.getByLabelText('Values are for'),
      '100 ml',
    );

    expect(changed).toHaveBeenLastCalledWith({
      per: '100 ml',
      energy: 250,
      fat: 3.5,
    });
    expect(fat.value).toBe('3,5');
  });

  it('sets up how the attribute is used', async () => {
    const changed = edit(NutritionTableSettings);

    await userEvent.click(
      await screen.findByLabelText('Let people filter by it'),
    );
    await userEvent.click(screen.getByLabelText('Show it on cards'));

    expect(changed).toHaveBeenLastCalledWith({
      ...attribute,
      filter: 'yes-no',
      onCard: true,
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
