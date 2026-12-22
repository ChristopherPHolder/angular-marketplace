import { parseTable, writeTable } from './table';

describe(parseTable, () => {
  it('reads cells with semicolons, quotes and line breaks in them', () => {
    const text =
      'id;NAME;TEXT\r\n7;"Boat; blue";"She said ""yes"".\nThen left."\r\n8;Oar;';

    expect(parseTable(text)).toEqual([
      { id: '7', NAME: 'Boat; blue', TEXT: 'She said "yes".\nThen left.' },
      { id: '8', NAME: 'Oar', TEXT: null },
    ]);
  });

  it('finds nothing in an empty file', () => {
    expect(parseTable('')).toEqual([]);
  });

  it('gets back what was written', () => {
    const rows = [
      { id: '1', TEXT: 'a;"b"\r\nc' },
      { id: '2', TEXT: null },
    ];

    expect(parseTable(writeTable(rows))).toEqual(rows);
  });
});
