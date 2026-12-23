import type { Shift } from './shift';
import {
  canShiftBecome,
  isShiftOpen,
  nextShiftStatuses,
  shiftHours,
  shiftProblem,
} from './shift-rules';

const shift: Shift = {
  id: 'demo:1',
  status: 'open',
  work: 'Early shift',
  team: 'counter',
  startsAt: '2026-03-09T12:00:00Z',
  endsAt: '2026-03-09T12:00:00Z',
  breakMinutes: 30,
};
const create = (changes: Partial<Shift> = {}): Shift => ({
  ...shift,
  ...changes,
});

describe('the rules of a shift', () => {
  it('goes from open only where it may', () => {
    const one = create({ status: 'open' });

    expect(nextShiftStatuses(one)).toEqual(['planned', 'cancelled']);
    expect(canShiftBecome(one, 'planned')).toBe(true);
    expect(canShiftBecome(one, 'confirmed')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isShiftOpen(create({ status: 'open' }))).toBe(true);
    expect(isShiftOpen(create({ status: 'done' }))).toBe(false);
  });

  const at = (hour: number) =>
    `2026-03-09T${String(hour).padStart(2, '0')}:00:00Z`;
  const early = create({
    status: 'planned',
    userId: 'demo:66',
    startsAt: at(6),
    endsAt: at(14),
    breakMinutes: 30,
  });

  it('can’t be at the same time as another one of the same person', () => {
    const late = { ...early, id: 'demo:2', startsAt: at(13), endsAt: at(20) };

    expect(shiftProblem(late, [early])).toBe('They already work at that time');
    expect(
      shiftProblem({ ...late, startsAt: at(14) }, [early]),
    ).toBeUndefined();
    expect(
      shiftProblem(late, [{ ...early, status: 'cancelled' }]),
    ).toBeUndefined();
  });

  it('has a break and an end', () => {
    expect(shiftHours(early)).toBe(7.5);
    expect(shiftProblem({ ...early, breakMinutes: 15 })).toBe(
      'More than six hours need a break of 30 minutes',
    );
    expect(shiftProblem({ ...early, endsAt: at(5) })).toBe(
      'It can’t end before it starts',
    );
  });
});
