import type { Project } from './project';
import {
  canProjectBecome,
  isProjectOpen,
  nextProjectStatuses,
  projectProblem,
} from './project-rules';

const project: Project = {
  id: 'demo:1',
  status: 'planned',
  name: 'New store in Northfield',
  ownerId: 'demo:1',
  ownerName: 'Somebody',
  budget: { amount: 2000, currency: 'EUR' },
  spent: { amount: 0, currency: 'EUR' },
  progress: 0,
  startsAt: '2026-03-09T12:00:00Z',
  dueAt: '2026-03-09T12:00:00Z',
};
const create = (changes: Partial<Project> = {}): Project => ({
  ...project,
  ...changes,
});

describe('the rules of a project', () => {
  it('goes from planned only where it may', () => {
    const one = create({ status: 'planned' });

    expect(nextProjectStatuses(one)).toEqual(['running', 'cancelled']);
    expect(canProjectBecome(one, 'running')).toBe(true);
    expect(canProjectBecome(one, 'paused')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isProjectOpen(create({ status: 'planned' }))).toBe(true);
    expect(isProjectOpen(create({ status: 'done' }))).toBe(false);
  });

  it('says what is wrong', () => {
    expect(
      projectProblem(
        create({
          startsAt: '2026-02-01T00:00:00Z',
          dueAt: '2026-01-01T00:00:00Z',
        }),
      ),
    ).toBe('It is due before it starts');
    expect(
      projectProblem(
        create({
          startsAt: '2026-01-01T00:00:00Z',
          dueAt: '2026-02-01T00:00:00Z',
        }),
      ),
    ).toBeUndefined();
  });
});
