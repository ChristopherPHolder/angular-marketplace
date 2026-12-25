import { fireEvent, screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { DayFilter as DateRangeFilter } from '@marketplace/fields/shared';
import { DateRangeDisplay } from './date-range-display/date-range-display';
import { DateRangeCardLabel } from './date-range-card-label/date-range-card-label';
import { DateRangeFormInput } from './date-range-form-input/date-range-form-input';
import { DateRangeComparisonCell } from './date-range-comparison-cell/date-range-comparison-cell';
import { DateRangeTableCell } from './date-range-table-cell/date-range-table-cell';
import { drawField } from '@marketplace/fields/testing';
import { PlainSettings as DateRangeSettings } from '@marketplace/fields/shared';

const attribute: AttributeDefinition = {
  name: 'date-range',
  label: 'Date range',
  type: 'date-range',
};

const { show, edit } = drawField(attribute);

describe('fields/date-range', () => {
  it.each([
    [{ from: '2026-03-09', to: '2026-03-12' }, 'March 9 – 12, 2026 4 days'],
    [{ from: '2026-03-09', to: '2026-03-09' }, 'March 9, 2026'],
  ])('writes %j as %j', async (value, text) => {
    const { read } = show(DateRangeDisplay, value);

    await expect.poll(read).toBe(text);
  });

  it.each([
    [{ from: '2026-03-12', to: '2026-03-09' }],
    [{ from: '2026-03-09' }],
    ['2026-03-09'],
    [null],
    [['2026-03-09', '2026-03-12']],
  ])('shows nothing instead of %j', async (wrong) => {
    const { read, value } = show(DateRangeDisplay, {
      from: '2026-03-09',
      to: '2026-03-12',
    });
    await expect.poll(read).toBe('March 9 – 12, 2026 4 days');

    value.set(wrong);

    await expect.poll(read).toBe('');
  });

  it.each([
    [
      'card label',
      DateRangeCardLabel,
      { from: '2026-03-09', to: '2026-03-12' },
      'Mar 9 – 12, 2026',
    ],
    [
      'table cell',
      DateRangeTableCell,
      { from: '2026-03-09', to: '2026-04-02' },
      'Mar 9 – Apr 2, 2026',
    ],
    [
      'comparison cell',
      DateRangeComparisonCell,
      { from: '2026-03-09', to: '2026-03-12' },
      'Mar 9 – 12, 2026 (4 days)',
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

  it('waits for both days', async () => {
    const changed = edit(DateRangeFormInput);

    fireEvent.input(await screen.findByLabelText('From'), {
      target: { value: '2026-03-09' },
    });
    expect(changed).not.toHaveBeenCalled();
    fireEvent.input(screen.getByLabelText('To'), {
      target: { value: '2026-03-12' },
    });

    expect(changed).toHaveBeenLastCalledWith({
      from: '2026-03-09',
      to: '2026-03-12',
    });
  });

  it('filters by days, as numbers that compare', async () => {
    const changed = edit(DateRangeFilter);

    await userEvent.type(
      await screen.findByLabelText('Starts after'),
      '2026-03-01',
    );
    await userEvent.type(screen.getByLabelText('Starts before'), '2026-03-31');
    expect(changed).toHaveBeenLastCalledWith({
      min: Date.UTC(2026, 2, 1),
      max: Date.UTC(2026, 2, 31),
    });

    await userEvent.clear(screen.getByLabelText('Starts after'));
    await userEvent.clear(screen.getByLabelText('Starts before'));
    expect(changed).toHaveBeenLastCalledWith(undefined);
  });

  it('sets up how the attribute is used', async () => {
    const changed = edit(DateRangeSettings);

    await userEvent.click(
      await screen.findByLabelText('Let people filter by it'),
    );
    await userEvent.click(screen.getByLabelText('Show it on cards'));

    expect(changed).toHaveBeenLastCalledWith({
      ...attribute,
      filter: 'range',
      onCard: true,
    });
  });
});
