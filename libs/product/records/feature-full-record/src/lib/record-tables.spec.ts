import { AttributeDefinition } from '@marketplace/core/configuration/util';
import { Lines, NO_LINES } from '@marketplace/product/basics/util';
import {
  RecordTable,
  narrowTables,
  recordTables,
  yearsIn,
} from './record-tables';

const SERVICES: RecordTable = {
  name: 'services',
  label: 'Services',
  columns: [
    { name: 'day', label: 'Day', type: 'date' },
    { name: 'what', label: 'What', type: 'text' },
  ],
  lines: [
    { day: '2024-03-09', what: 'New belt' },
    { day: '2022', what: 'Oil' },
    { day: '', what: 'Belt checked' },
  ],
};
const OWNERS: RecordTable = {
  name: 'owners',
  label: 'Owners',
  columns: [{ name: 'who', label: 'Who', type: 'text' }],
  lines: [{ who: 'A family with a belt' }],
};

describe(recordTables, () => {
  it('takes the tables somebody filled in, in the order of the market', () => {
    const says: Record<string, Lines> = {
      services: SERVICES,
      owners: OWNERS,
    };
    const ask = (name: string, type = 'table'): AttributeDefinition => ({
      name,
      label: name,
      type,
    });

    const tables = recordTables(
      [ask('owners'), ask('color', 'text'), ask('races'), ask('services')],
      (name) => says[name] ?? NO_LINES,
    );

    expect(tables.map(({ name }) => name)).toEqual(['owners', 'services']);
  });
});

describe(yearsIn, () => {
  it('knows each year once, the latest first', () => {
    expect(yearsIn([SERVICES, SERVICES, OWNERS])).toEqual(['2024', '2022']);
  });
});

describe(narrowTables, () => {
  it.each([
    [
      { words: '', year: '' },
      { services: 3, owners: 1 },
    ],
    [
      { words: 'belt', year: '' },
      { services: 2, owners: 1 },
    ],
    [{ words: '', year: '2022' }, { services: 1 }],
    [{ words: 'belt', year: '2022' }, {}],
  ])('for %j', (asked, found) => {
    const tables = narrowTables([SERVICES, OWNERS], asked);

    expect(
      Object.fromEntries(tables.map(({ name, lines }) => [name, lines.length])),
    ).toEqual(found);
  });
});
