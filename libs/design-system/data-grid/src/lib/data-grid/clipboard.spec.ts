import { fromClipboard, toClipboard } from './clipboard';

describe(fromClipboard, () => {
  it('reads what a spreadsheet copies', () => {
    expect(fromClipboard('Kayak\t290\r\nTent\t\r\n')).toEqual([
      ['Kayak', '290'],
      ['Tent', ''],
    ]);
  });

  it('gets back what was copied, also with lines and quotes in it', () => {
    const cells = [
      ['Red,\n"nearly new"', '1'],
      ['A\tB', ''],
    ];

    expect(fromClipboard(toClipboard(cells))).toEqual(cells);
  });
});
