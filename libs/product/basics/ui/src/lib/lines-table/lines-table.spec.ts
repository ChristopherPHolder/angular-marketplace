import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Lines } from '@marketplace/product/basics/util';
import { LinesTable } from './lines-table';

describe(LinesTable, () => {
  it('adds up what it is asked to, also what is not shown', () => {
    mount({ sums: ['length'], most: 1 });

    expect(readRows()).toEqual([
      ['Song', 'Length'],
      ['Low tide', '4.5 min'],
      ['Together', '7.5 min'],
    ]);
  });

  it('sorts by a column, one way and then the other', async () => {
    mount({});
    const header = screen.getByRole('columnheader', { name: 'Length' });

    await userEvent.click(within(header).getByRole('button'));
    expect(readRows()[1]).toEqual(['Night bus', '3 min']);

    await userEvent.click(within(header).getByRole('button'));
    expect(readRows()[1]).toEqual(['Low tide', '4.5 min']);
  });

  it('says that nothing was found', () => {
    mount({ of: { ...SONGS, lines: [] }, sums: ['length'] });

    expect(readRows().slice(1)).toEqual([['Nothing here has these words']]);
  });

  const SONGS: Lines = {
    columns: [
      { name: 'song', label: 'Song', type: 'text' },
      { name: 'length', label: 'Length', type: 'number', unit: 'min' },
    ],
    lines: [
      { song: 'Low tide', length: '4.5' },
      { song: 'Night bus', length: '3' },
    ],
  };

  function mount({
    of = SONGS,
    sums = [],
    most = Infinity,
  }: {
    readonly of?: Lines;
    readonly sums?: readonly string[];
    readonly most?: number;
  }) {
    TestBed.createComponent(LinesTable, {
      bindings: [
        inputBinding('of', () => of),
        inputBinding('label', () => 'Songs'),
        inputBinding('sums', () => sums),
        inputBinding('most', () => most),
      ],
    }).detectChanges();
  }

  const readRows = () =>
    screen
      .getAllByRole('row')
      .map((row) =>
        Array.from(row.children).map((cell) =>
          (cell.textContent ?? '').replaceAll('\u00a0', ' ').trim(),
        ),
      );
});
