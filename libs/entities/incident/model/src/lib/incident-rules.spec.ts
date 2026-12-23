import type { Incident } from './incident';
import {
  canIncidentBecome,
  incidentProblem,
  isIncidentOpen,
  nextIncidentStatuses,
} from './incident-rules';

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
const create = (changes: Partial<Incident> = {}): Incident => ({
  ...incident,
  ...changes,
});

describe('the rules of an incident', () => {
  it('goes from open only where it may', () => {
    const one = create({ status: 'open' });

    expect(nextIncidentStatuses(one)).toEqual(['working', 'resolved']);
    expect(canIncidentBecome(one, 'working')).toBe(true);
  });

  it('knows when there is nothing left to do', () => {
    expect(isIncidentOpen(create({ status: 'open' }))).toBe(true);
    expect(isIncidentOpen(create({ status: 'resolved' }))).toBe(false);
  });

  it('says what is wrong', () => {
    expect(
      incidentProblem(create({ severity: 'critical', status: 'working' })),
    ).toBe('Say who takes care of it');
    expect(
      incidentProblem(
        create({
          severity: 'critical',
          status: 'working',
          assigneeId: 'demo:3',
        }),
      ),
    ).toBeUndefined();
  });
});
