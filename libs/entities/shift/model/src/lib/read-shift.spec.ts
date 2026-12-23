import { readShift } from './read-shift';
import { shiftWords, selectShifts } from './select-shifts';
import type { Shift } from './shift';

const shift: Shift = {
  id: 'demo:1',
  status: 'open',
  work: 'Early shift',
  team: 'counter',
  startsAt: '2026-03-09T12:00:00Z',
  endsAt: '2026-03-09T12:00:00Z',
  breakMinutes: 30,
};

describe(readShift, () => {
  it('reads what we send, and nothing else', () => {
    expect(readShift({ ...shift, surprise: true })).toEqual(shift);
  });

  it('refuses it without work', () => {
    expect(readShift({ ...shift, work: undefined })).toBeUndefined();
    expect(readShift({ ...shift, status: 'made-up' })).toBeUndefined();
    expect(readShift('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readShift({ ...shift, note: Symbol() })).toEqual(shift);
  });
});

describe(selectShifts, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...shift, id: `demo:${id}` }));
    const all = [shift, ...others];

    expect(shiftWords(shift)).toContain('Early shift');
    expect(
      selectShifts(all, { text: 'early', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectShifts(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectShifts(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
