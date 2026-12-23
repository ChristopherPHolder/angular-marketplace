import { readTimeEntry } from './read-time-entry';
import { timeEntryWords, selectTimeEntries } from './select-time-entries';
import type { TimeEntry } from './time-entry';

const timeEntry: TimeEntry = {
  id: 'demo:1',
  status: 'running',
  work: 'Counter',
  userId: 'demo:1',
  userName: 'Somebody',
  startedAt: '2026-03-09T12:00:00Z',
  breakMinutes: 0,
  source: 'clock',
};

describe(readTimeEntry, () => {
  it('reads what we send, and nothing else', () => {
    expect(readTimeEntry({ ...timeEntry, surprise: true })).toEqual(timeEntry);
  });

  it('refuses it without work', () => {
    expect(readTimeEntry({ ...timeEntry, work: undefined })).toBeUndefined();
    expect(readTimeEntry({ ...timeEntry, status: 'made-up' })).toBeUndefined();
    expect(readTimeEntry('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readTimeEntry({ ...timeEntry, endedAt: Symbol() })).toEqual(
      timeEntry,
    );
  });
});

describe(selectTimeEntries, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...timeEntry, id: `demo:${id}` }));
    const all = [timeEntry, ...others];

    expect(timeEntryWords(timeEntry)).toContain('Counter');
    expect(
      selectTimeEntries(all, { text: 'counter', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectTimeEntries(all, { filters: { id: 'demo:3' } }).items).toEqual(
      [others[1]],
    );
    expect(selectTimeEntries(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
