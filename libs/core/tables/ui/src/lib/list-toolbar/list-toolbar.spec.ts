import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ListOrder, ListToolbar } from './list-toolbar';

describe(ListToolbar, () => {
  it('searches once somebody presses enter, not at every key', async () => {
    const { textChange } = mountToolbar({});

    await userEvent.type(await screen.findByRole('searchbox'), 'lamp');
    expect(textChange).not.toHaveBeenCalled();

    await userEvent.keyboard('{Enter}');
    expect(textChange).toHaveBeenCalledExactlyOnceWith('lamp');
  });

  it('finds while somebody types where the whole list is here', async () => {
    const { textChange } = mountToolbar({ live: true });

    await userEvent.type(await screen.findByRole('searchbox'), 'la');

    expect(textChange.mock.calls).toEqual([['l'], ['la']]);
  });

  it('shows everything again when the field is emptied', async () => {
    const { textChange } = mountToolbar({ text: 'lamp' });

    await userEvent.clear(await screen.findByDisplayValue('lamp'));

    expect(textChange).toHaveBeenCalledExactlyOnceWith('');
  });

  it('changes the order', async () => {
    const { sortChange } = mountToolbar({ sort: '-askedAt' });

    await userEvent.selectOptions(
      await screen.findByRole('combobox', { name: 'Sort by' }),
      'Most helpful first',
    );

    expect(sortChange).toHaveBeenCalledExactlyOnceWith('-helpful');
  });

  it('asks for no order where there is only one', async () => {
    mountToolbar({ orders: [] });

    await screen.findByRole('searchbox');

    expect(screen.queryByRole('combobox')).toBeNull();
  });

  it('counts, also when there is nothing', async () => {
    mountToolbar({ total: 0 });

    await expect
      .poll(() => screen.getByRole('status').textContent?.trim())
      .toBe('0 found');
  });

  function mountToolbar({
    text = '',
    sort = '',
    total,
    live = false,
    orders = [
      { value: '-askedAt', label: 'Newest first' },
      { value: '-helpful', label: 'Most helpful first' },
    ],
  }: {
    readonly text?: string;
    readonly sort?: string;
    readonly total?: number;
    readonly live?: boolean;
    readonly orders?: readonly ListOrder[];
  }) {
    const textChange = vi.fn<(text: string) => void>();
    const sortChange = vi.fn<(sort: string) => void>();
    TestBed.createComponent(ListToolbar, {
      bindings: [
        inputBinding('searchLabel', () => 'Search in questions'),
        inputBinding('orders', () => orders),
        inputBinding('text', () => text),
        inputBinding('sort', () => sort),
        inputBinding('total', () => total),
        inputBinding('live', () => live),
        outputBinding('textChange', textChange),
        outputBinding('sortChange', sortChange),
      ],
    });
    return { textChange, sortChange };
  }
});
