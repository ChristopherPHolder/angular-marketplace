import { readAbsence } from './read-absence';
import { absenceWords, selectAbsences } from './select-absences';
import type { Absence } from './absence';

const absence: Absence = {
  id: 'demo:1',
  status: 'asked',
  summary: 'Summer holiday',
  userId: 'demo:1',
  userName: 'Somebody',
  kind: 'holiday',
  from: '2026-03-09T12:00:00Z',
  until: '2026-03-09T12:00:00Z',
  halfDay: false,
};

describe(readAbsence, () => {
  it('reads what we send, and nothing else', () => {
    expect(readAbsence({ ...absence, surprise: true })).toEqual(absence);
  });

  it('refuses it without summary', () => {
    expect(readAbsence({ ...absence, summary: undefined })).toBeUndefined();
    expect(readAbsence({ ...absence, status: 'made-up' })).toBeUndefined();
    expect(readAbsence('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readAbsence({ ...absence, note: Symbol() })).toEqual(absence);
  });
});

describe(selectAbsences, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...absence, id: `demo:${id}` }));
    const all = [absence, ...others];

    expect(absenceWords(absence)).toContain('Summer holiday');
    expect(
      selectAbsences(all, { text: 'summer', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectAbsences(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectAbsences(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
