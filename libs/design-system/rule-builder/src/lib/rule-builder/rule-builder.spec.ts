import { inputBinding, signal, twoWayBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { RuleComparison, RuleField, RuleGroup } from '../rules';
import { RuleBuilder } from './rule-builder';

describe(RuleBuilder, () => {
  it('builds a line about the first field, and starts in it', async () => {
    const { value } = await mountRules({ match: 'all', rules: [] });
    expect(screen.getByText('No lines yet')).toBeTruthy();

    await userEvent.click(screen.getByRole('button', { name: 'Add a line' }));

    expect(value().rules).toEqual([
      { field: 'total', comparison: 'more', value: 0 },
    ]);
    await expect
      .poll(() => document.activeElement?.getAttribute('aria-label'))
      .toBe('Field');
  });

  it('keeps what still makes sense when the field changes', async () => {
    const { value } = await mountRules({
      match: 'all',
      rules: [{ field: 'total', comparison: 'more', value: 500 }],
    });
    const field = screen.getByRole('combobox', { name: 'Field' });

    await userEvent.selectOptions(field, 'Weight');
    expect(value().rules).toEqual([
      { field: 'weight', comparison: 'more', value: 500 },
    ]);

    await userEvent.selectOptions(field, 'Status');
    expect(value().rules).toEqual([
      { field: 'status', comparison: 'is', value: 'paid' },
    ]);
  });

  it('asks for a value only where there is one to compare with', async () => {
    const { value } = await mountRules({
      match: 'all',
      rules: [{ field: 'placedAt', comparison: 'older', value: 5 }],
    });
    expect(screen.getByRole('spinbutton', { name: 'Value' })).toBeTruthy();
    expect(screen.getByText('days')).toBeTruthy();

    await userEvent.selectOptions(
      screen.getByRole('combobox', { name: 'Comparison' }),
      'missing',
    );

    expect(value().rules).toEqual([
      { field: 'placedAt', comparison: 'missing' },
    ]);
    await expect
      .poll(() => screen.queryByRole('spinbutton', { name: 'Value' }))
      .toBeNull();
  });

  it('keeps the last number while somebody types another', async () => {
    const { value } = await mountRules({
      match: 'all',
      rules: [{ field: 'total', comparison: 'more', value: 500 }],
    });
    const field = screen.getByRole('spinbutton', { name: 'Value' });

    await userEvent.clear(field);
    expect(value().rules[0]).toMatchObject({ value: 500 });
    await userEvent.type(field, '42');

    expect(value().rules[0]).toMatchObject({ value: 42 });
  });

  it('holds groups in groups, and takes them out again', async () => {
    const line = { field: 'total', comparison: 'more', value: 500 };
    const { value } = await mountRules({ match: 'all', rules: [line] });

    await userEvent.click(screen.getByRole('button', { name: 'Add a group' }));
    const group = await screen.findByRole('group', { name: 'Group' });
    await userEvent.click(
      within(group).getByRole('button', { name: 'Add a line' }),
    );

    expect(value()).toEqual({
      match: 'all',
      rules: [
        line,
        {
          match: 'any',
          rules: [
            { ...line, value: 0 },
            { ...line, value: 0 },
          ],
        },
      ],
    });
    // The inner one is as deep as it goes.
    expect(
      within(group).queryByRole('button', { name: 'Add a group' }),
    ).toBeNull();
    expect(within(group).getByText('or')).toBeTruthy();

    await userEvent.click(screen.getByRole('button', { name: 'Remove Group' }));

    expect(value().rules).toEqual([line]);
  });

  it('shows a field that is gone instead of changing the rule', async () => {
    const { value } = await mountRules({
      match: 'all',
      rules: [{ field: 'color', comparison: 'is', value: 'red' }],
    });

    const field = screen.getByRole<HTMLSelectElement>('combobox', {
      name: 'Field',
    });

    await expect.poll(() => field.value).toBe('color');
    expect(value().rules).toHaveLength(1);
  });
});

const FIELDS: readonly RuleField[] = [
  { name: 'total', label: 'Total', type: 'number', unit: 'EUR' },
  { name: 'weight', label: 'Weight', type: 'number' },
  {
    name: 'status',
    label: 'Status',
    type: 'choice',
    options: [
      { value: 'paid', label: 'Paid' },
      { value: 'sent', label: 'Sent' },
    ],
  },
  { name: 'placedAt', label: 'Placed', type: 'date' },
];
const COMPARISONS: readonly RuleComparison[] = [
  { value: 'more', label: 'is more than', types: ['number'] },
  { value: 'is', label: 'is', types: ['number', 'choice'] },
  {
    value: 'older',
    label: 'is longer ago than',
    types: ['date'],
    takes: 'number',
    unit: 'days',
  },
  { value: 'missing', label: 'is missing', types: ['date'], isAlone: true },
];
const TEXTS = {
  match: 'What has to be true',
  all: 'All of them',
  any: 'One of them',
  and: 'and',
  or: 'or',
  field: 'Field',
  comparison: 'Comparison',
  value: 'Value',
  add: 'Add a line',
  addGroup: 'Add a group',
  remove: 'Remove',
  group: 'Group',
  empty: 'No lines yet',
};

async function mountRules(start: RuleGroup) {
  const value = signal(start);
  TestBed.createComponent(RuleBuilder, {
    bindings: [
      twoWayBinding('value', value),
      inputBinding('fields', () => FIELDS),
      inputBinding('comparisons', () => COMPARISONS),
      inputBinding('texts', () => TEXTS),
      inputBinding('label', () => 'Condition'),
      inputBinding('depth', () => 2),
    ],
  });
  await screen.findByRole('button', { name: 'Add a line' });
  return { value };
}
