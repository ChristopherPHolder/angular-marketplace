import { AttributeDefinition } from '@marketplace/core/configuration/util';
import { linesIn } from '@marketplace/product/basics/util';
import { logColumns, logEntries } from './log-entries';

const FIELD: AttributeDefinition = {
  name: 'history',
  label: 'History',
  type: 'table',
  settings: {
    columns: [
      { name: 'what', label: 'What' },
      { name: 'day', label: 'Day', type: 'date' },
      { name: 'distance', label: 'Distance', type: 'number' },
      { name: 'where', label: 'Where' },
    ],
  },
};
const ANY = { gapMonths: 0, grows: false };

describe(logColumns, () => {
  it('finds out what each column is for', () => {
    const { when, what, number, others } = logColumns(linesIn([], FIELD), {
      when: '',
      what: '',
    });

    expect([when, what, number].map((one) => one?.name)).toEqual([
      'day',
      'what',
      'distance',
    ]);
    expect(others.map(({ name }) => name)).toEqual(['where']);
  });
});

describe(logEntries, () => {
  it('starts with the oldest, whatever order somebody wrote them in', () => {
    expect(
      whatIn(['Oil | 2024-05', 'Belt | 2021', 'Tyres | 2024-04-30']),
    ).toEqual(['Belt', 'Tyres', 'Oil']);
  });

  it('keeps the order when it isn’t only days', () => {
    expect(
      whatIn(['Bought | 1990', 'Kept | For a while', 'Sold | 1980']),
    ).toEqual(['Bought', 'Kept', 'Sold']);
  });

  it('notices a long time without a word', () => {
    const entries = read(['A | 2020-01', 'B | 2020-10', 'C | 2023-10'], {
      ...ANY,
      gapMonths: 24,
    });

    expect(entries.map(({ gap }) => gap)).toEqual([undefined, undefined, 36]);
  });

  it('notices a number that went back', () => {
    const entries = read(
      ['A | 2020 | 80000', 'B | 2021 | 45000', 'C | 2022 | 81000'],
      { ...ANY, grows: true },
    );

    expect(entries.map(({ isOdd }) => isOdd)).toEqual([false, true, false]);
  });

  const read = (value: readonly string[], options = ANY) => {
    const lines = linesIn(value, FIELD);
    return logEntries(
      lines,
      logColumns(lines, { when: '', what: '' }),
      options,
    );
  };
  const whatIn = (value: readonly string[]) =>
    read(value).map(({ line }) => line['what']);
});
