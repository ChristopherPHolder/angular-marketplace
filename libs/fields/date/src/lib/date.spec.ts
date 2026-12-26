import { fireEvent, screen } from '@testing-library/dom';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { useMarket } from '@marketplace/core/configuration/testing';
import { DateDisplay } from './date-display/date-display';
import { DateCardLabel } from './date-card-label/date-card-label';
import { DateFormInput } from './date-form-input/date-form-input';
import { DateTableCell } from './date-table-cell/date-table-cell';
import { drawField } from '@marketplace/fields/testing';
import { DateCardLabel as DateComparisonCell } from './date-card-label/date-card-label';

const attribute: AttributeDefinition = {
  name: 'date',
  label: 'Date',
  type: 'date',
};

const { show, edit } = drawField(attribute);

describe('fields/date', () => {
  it.each([
    ['2026-03-09', 'March 9, 2026'],
    ['2026-03-09T22:15:00Z', 'March 9, 2026'],
  ])('writes %j as %j', async (value, text) => {
    const { read } = show(DateDisplay, value);

    await expect.poll(read).toBe(text);
  });

  it.each([['2026-02-30'], ['9 March'], [20260309], [null]])(
    'shows nothing instead of %j',
    async (wrong) => {
      const { read, value } = show(DateDisplay, '2026-03-09');
      await expect.poll(read).toBe('March 9, 2026');

      value.set(wrong);

      await expect.poll(read).toBe('');
    },
  );

  it.each([
    ['card label', DateCardLabel],
    ['table cell', DateTableCell],
    ['comparison cell', DateComparisonCell],
  ])(
    'fits into a %s, and leaves it empty without a value',
    async (_, component) => {
      const { read, value } = show(component, '2026-03-09');
      await expect.poll(read).toContain('2026');

      value.set({ unexpected: true });

      await expect.poll(read).toBe('');
    },
  );

  it('is written the way the market does', async () => {
    useMarket({ language: 'de' });
    const { read } = show(DateDisplay, '2026-03-09');

    await expect.poll(read).toBe('9. März 2026');
  });

  it('takes a day and forgets it again', async () => {
    const changed = edit(DateFormInput);
    const field = await screen.findByLabelText('Date');

    fireEvent.input(field, { target: { value: '2026-03-09' } });
    expect(changed).toHaveBeenLastCalledWith('2026-03-09');

    fireEvent.input(field, { target: { value: '' } });
    expect(changed).toHaveBeenLastCalledWith(undefined);
  });
});
