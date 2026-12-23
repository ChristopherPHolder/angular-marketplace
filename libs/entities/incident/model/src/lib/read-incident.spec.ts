import { readIncident } from './read-incident';
import { incidentWords, selectIncidents } from './select-incidents';
import type { Incident } from './incident';

const incident: Incident = {
  id: 'demo:1',
  status: 'open',
  title: 'Payments are slow',
  severity: 'minor',
  area: 'system',
  reporterId: 'demo:1',
  reporterName: 'Somebody',
  startedAt: '2026-03-09T12:00:00Z',
};

describe(readIncident, () => {
  it('reads what we send, and nothing else', () => {
    expect(readIncident({ ...incident, surprise: true })).toEqual(incident);
  });

  it('refuses it without title', () => {
    expect(readIncident({ ...incident, title: undefined })).toBeUndefined();
    expect(readIncident({ ...incident, status: 'made-up' })).toBeUndefined();
    expect(readIncident('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readIncident({ ...incident, resolvedAt: Symbol() })).toEqual(
      incident,
    );
  });
});

describe(selectIncidents, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...incident, id: `demo:${id}` }));
    const all = [incident, ...others];

    expect(incidentWords(incident)).toContain('Payments are slow');
    expect(
      selectIncidents(all, { text: 'payments', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectIncidents(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectIncidents(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
