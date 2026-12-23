import type { Absence } from './absence';
import {
  absenceDays,
  absenceProblem,
  canAbsenceBecome,
  isAbsenceOpen,
  nextAbsenceStatuses,
} from './absence-rules';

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
const create = (changes: Partial<Absence> = {}): Absence => ({
  ...absence,
  ...changes,
});

describe('the rules of an absence', () => {
  it('goes from asked only where it may', () => {
    const one = create({ status: 'asked' });

    expect(nextAbsenceStatuses(one)).toEqual([
      'approved',
      'declined',
      'withdrawn',
    ]);
    expect(canAbsenceBecome(one, 'approved')).toBe(true);
  });

  it('knows when there is nothing left to do', () => {
    expect(isAbsenceOpen(create({ status: 'asked' }))).toBe(true);
    expect(isAbsenceOpen(create({ status: 'declined' }))).toBe(false);
  });

  it('counts working days only', () => {
    // A Friday to the Monday after it.
    const away = create({
      from: '2026-03-06T09:00:00Z',
      until: '2026-03-09T09:00:00Z',
      halfDay: false,
    });

    expect(absenceDays(away)).toBe(2);
    expect(absenceDays({ ...away, halfDay: true })).toBe(1.5);
  });

  it('needs somebody else to stand in', () => {
    expect(
      absenceProblem(create({ userId: 'demo:3', standInId: 'demo:3' })),
    ).toBe('Somebody else has to stand in');
  });
});
