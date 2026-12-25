import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { NumberRangeDisplay } from './number-range-display/number-range-display';
import { NumberRangeCardLabel } from './number-range-card-label/number-range-card-label';
import { NumberRangeFilter } from './number-range-filter/number-range-filter';
import { NumberRangeFormInput } from './number-range-form-input/number-range-form-input';
import { NumberRangeDisplay as NumberRangeComparisonCell } from './number-range-display/number-range-display';
import { NumberRangeTableCell } from './number-range-table-cell/number-range-table-cell';
import { NumberRangeSettings } from './number-range-settings/number-range-settings';
import { drawField } from '@marketplace/fields/testing';

const attribute: AttributeDefinition = {
  name: 'number-range',
  label: 'Number range',
  type: 'number-range',
};

const { show, edit } = drawField(attribute);

describe('fields/number-range', () => {
  it.each([
    [{ from: 3, to: 12 }, '3–12 years', { unit: 'years' }],
    [{ from: 18 }, 'from 18 years', { unit: 'years' }],
    [{ to: 3 }, 'up to 3 years', { unit: 'years' }],
    ['3+', 'from 3 years', { unit: 'years' }],
    ['3 - 12', '3–12 years', { unit: 'years' }],
    [{ from: 2, to: 5 }, '2–5 people', { unit: 'people' }],
    [{ from: 1500 }, 'from 1,500 people', { unit: 'people' }],
    [{ from: -5, to: 20.5 }, '-5–20.5', {}],
    [{ to: 5 }, 'up to 5', {}],
  ])('writes %j as %j', async (value, text, changes) => {
    const { read } = show(NumberRangeDisplay, value, changes);

    await expect.poll(read).toBe(text);
  });

  it.each([['adults'], [{ from: 12, to: 3 }], [{ from: '3' }], [null], [{}]])(
    'shows nothing instead of %j',
    async (wrong) => {
      const { read, value } = show(
        NumberRangeDisplay,
        { from: 3, to: 12 },
        { unit: 'years' },
      );
      await expect.poll(read).toBe('3–12 years');

      value.set(wrong);

      await expect.poll(read).toBe('');
    },
  );

  it.each([
    [
      'card label',
      NumberRangeCardLabel,
      { from: 18 },
      '18+',
      { unit: 'years' },
    ],
    [
      'card label',
      NumberRangeCardLabel,
      { from: 2, to: 5 },
      '2–5 people',
      { unit: 'people' },
    ],
    ['table cell', NumberRangeTableCell, { to: 3 }, '0–3', { unit: 'years' }],
    [
      'comparison cell',
      NumberRangeComparisonCell,
      6,
      'from 6 years',
      { unit: 'years' },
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

  it('finds what is suitable for an age', async () => {
    const changed = edit(NumberRangeFilter, undefined, {
      unit: 'years',
      label: 'Age',
    });

    await userEvent.type(await screen.findByLabelText('Age'), '6');
    await userEvent.tab();
    expect(changed).toHaveBeenLastCalledWith({ max: 6 });

    await userEvent.clear(screen.getByLabelText('Age'));
    await userEvent.tab();
    expect(changed).toHaveBeenLastCalledWith(undefined);
  });

  it('takes a number to start from, and one to end with if there is one', async () => {
    const changed = edit(NumberRangeFormInput, undefined, { unit: 'years' });

    await userEvent.type(await screen.findByLabelText('From'), '6');
    expect(changed).toHaveBeenLastCalledWith({ from: 6 });

    await userEvent.type(screen.getByLabelText('Up to'), '1');
    await screen.findByText('This is less than the start');
    expect(changed).toHaveBeenLastCalledWith(undefined);

    await userEvent.type(screen.getByLabelText('Up to'), '2,5');
    expect(changed).toHaveBeenLastCalledWith({ from: 6, to: 12.5 });
  });

  it('lets the market say what is counted', async () => {
    const changed = edit(NumberRangeSettings);

    await userEvent.type(await screen.findByLabelText('Unit'), 'people');

    expect(changed).toHaveBeenLastCalledWith({ ...attribute, unit: 'people' });
  });
});
