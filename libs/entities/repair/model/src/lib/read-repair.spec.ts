import { readRepair } from './read-repair';
import { repairWords, selectRepairs } from './select-repairs';
import type { Repair } from './repair';

const repair: Repair = {
  id: 'demo:1',
  status: 'received',
  fault: 'Does not switch on',
  userId: 'demo:1',
  userName: 'Somebody',
  warranty: false,
  minutesWorked: 0,
  receivedAt: '2026-03-09T12:00:00Z',
  promisedAt: '2026-03-09T12:00:00Z',
};

describe(readRepair, () => {
  it('reads what we send, and nothing else', () => {
    expect(readRepair({ ...repair, surprise: true })).toEqual(repair);
  });

  it('refuses it without fault', () => {
    expect(readRepair({ ...repair, fault: undefined })).toBeUndefined();
    expect(readRepair({ ...repair, status: 'made-up' })).toBeUndefined();
    expect(readRepair('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readRepair({ ...repair, diagnosis: Symbol() })).toEqual(repair);
  });
});

describe(selectRepairs, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...repair, id: `demo:${id}` }));
    const all = [repair, ...others];

    expect(repairWords(repair)).toContain('Does not switch on');
    expect(
      selectRepairs(all, { text: 'does', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectRepairs(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectRepairs(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
