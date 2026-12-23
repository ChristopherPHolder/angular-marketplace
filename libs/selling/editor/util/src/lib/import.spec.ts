import type { ListingType } from '@marketplace/core/configuration/util';
import { readAmount, readTable } from './import-table';
import {
  importFieldsOf,
  matchColumns,
  problemsIn,
  repairAll,
  toEditorValues,
  toImportRows,
} from './match-columns';

const FLAT: ListingType = {
  label: 'Flat',
  attributes: [
    { name: 'rooms', label: 'Rooms', type: 'number', required: true },
    {
      name: 'heating',
      label: 'Heating',
      type: 'single-choice',
      options: ['Gas', 'Heat pump'],
    },
    { name: 'plan', label: 'Floor plan', type: 'image' },
  ],
};
const FIELDS = importFieldsOf(FLAT);

describe(readTable, () => {
  it('reads what a German spreadsheet saves', () => {
    expect(
      readTable(
        '\uFEFFTitel;Preis\r\n"Loft; hell";1.200,00\r\n\r\nHof;900\r\n',
      ),
    ).toEqual({
      columns: ['Titel', 'Preis'],
      rows: [
        ['Loft; hell', '1.200,00'],
        ['Hof', '900'],
      ],
    });
  });

  it('keeps lines and quotes within a cell', () => {
    expect(readTable('name,text\nLamp,"two\nlines, ""new"""').rows).toEqual([
      ['Lamp', 'two\nlines, "new"'],
    ]);
  });

  it('fills up short lines, and reads what was copied', () => {
    expect(readTable('a\tb\n1').rows).toEqual([['1', '']]);
  });
});

describe(readAmount, () => {
  it.each([
    ['1.299,00 €', 1299],
    ['1,299.50', 1299.5],
    ['12.500', 12500],
    ['€ 7,5', 7.5],
    ['free', undefined],
  ])('reads %s', (text, amount) => {
    expect(readAmount(text)).toBe(amount);
  });
});

describe(matchColumns, () => {
  it('guesses what each column is, also in other languages', () => {
    expect(
      matchColumns(['Preis', 'Titel', 'rooms', 'Heating type', 'Note'], FIELDS),
    ).toEqual({
      title: 'Titel',
      amount: 'Preis',
      'attributes.rooms': 'rooms',
      'attributes.heating': 'Heating type',
    });
  });

  it('leaves out what doesn’t fit into a cell', () => {
    expect(FIELDS.map(({ name }) => name)).not.toContain('attributes.plan');
  });
});

describe('an import', () => {
  const table = readTable(
    'title,price,rooms,heating\nLoft,1200,3,gas\nHof,,many,Steam\nAnnexe,800,2,Steam',
  );
  const rows = toImportRows(table, matchColumns(table.columns, FIELDS));

  it('says what is wrong, cell by cell', () => {
    expect(
      problemsIn(rows, FIELDS).map(({ line, field }) => [line, field]),
    ).toEqual([
      [2, 'amount'],
      [2, 'attributes.rooms'],
      [2, 'attributes.heating'],
      [3, 'attributes.heating'],
    ]);
  });

  it('repairs the same mistake everywhere at once', () => {
    const repaired = repairAll(rows, {
      field: 'attributes.heating',
      from: 'Steam',
      to: 'Gas',
    });

    expect(problemsIn(repaired, FIELDS)).toHaveLength(2);
  });

  it('becomes what somebody would have typed', () => {
    expect(
      toEditorValues(rows[0], FIELDS, { type: 'flat', categoryId: 'demo:1' }),
    ).toMatchObject({
      type: 'flat',
      title: 'Loft',
      amount: 1200,
      quantity: 1,
      attributes: { rooms: 3, heating: 'Gas' },
    });
  });
});
