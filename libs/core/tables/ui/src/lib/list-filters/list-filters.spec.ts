import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { FilterChoices, ListFilter } from '@marketplace/core/tables/util';
import { ListFilters } from './list-filters';

const FIELDS: readonly ListFilter[] = [
  {
    name: 'status',
    label: 'Status',
    isMain: true,
    options: [
      { value: 'open', label: 'Open' },
      { value: 'accepted', label: 'Accepted' },
    ],
  },
  {
    name: 'reason',
    label: 'Reason',
    options: [{ value: 'damaged', label: 'Arrived damaged' }],
  },
  { name: 'amount', label: 'Amount' },
];

describe(ListFilters, () => {
  it('starts with what the address says', async () => {
    mountFilters({ status: 'accepted', reason: 'damaged' });

    expect(
      await screen.findByRole('radio', { name: 'Accepted' }),
    ).toHaveProperty('checked', true);
    expect(screen.getByRole('combobox', { name: 'Reason' })).toHaveProperty(
      'value',
      'damaged',
    );
  });

  it('applies several quick choices at once', async () => {
    const filtersChange = mountFilters({});

    await userEvent.click(await screen.findByRole('radio', { name: 'Open' }));
    await userEvent.selectOptions(
      screen.getByRole('combobox', { name: 'Reason' }),
      'Arrived damaged',
    );
    await userEvent.type(screen.getByLabelText('From'), '20{Tab}');

    await expect
      .poll(() => filtersChange.mock.lastCall?.[0])
      .toEqual({ status: 'open', reason: 'damaged', amount: '20..' });
  });

  it('shows everything again', async () => {
    const filtersChange = mountFilters({ status: 'open' });

    await userEvent.click(await screen.findByRole('radio', { name: 'All' }));

    await expect
      .poll(() => filtersChange.mock.lastCall?.[0])
      .toEqual({ status: '' });
  });

  function mountFilters(filters: FilterChoices) {
    const filtersChange = vi.fn<(filters: FilterChoices) => void>();
    TestBed.createComponent(ListFilters, {
      bindings: [
        inputBinding('fields', () => FIELDS),
        inputBinding('filters', () => filters),
        outputBinding('filtersChange', filtersChange),
      ],
    });
    return filtersChange;
  }
});
