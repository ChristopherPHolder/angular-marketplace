import type { Experiment } from './experiment';
import {
  canExperimentBecome,
  experimentProblem,
  isExperimentOpen,
  nextExperimentStatuses,
} from './experiment-rules';

const experiment: Experiment = {
  id: 'demo:1',
  status: 'draft',
  name: 'Bigger pictures',
  hypothesis: 'More people open a listing.',
  ownerId: 'demo:1',
  ownerName: 'Somebody',
  measure: 'Orders per visit',
  share: 5,
};
const create = (changes: Partial<Experiment> = {}): Experiment => ({
  ...experiment,
  ...changes,
});

describe('the rules of an experiment', () => {
  it('goes from draft only where it may', () => {
    const one = create({ status: 'draft' });

    expect(nextExperimentStatuses(one)).toEqual(['running']);
    expect(canExperimentBecome(one, 'running')).toBe(true);
    expect(canExperimentBecome(one, 'paused')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isExperimentOpen(create({ status: 'draft' }))).toBe(true);
    expect(isExperimentOpen(create({ status: 'finished' }))).toBe(false);
  });

  it('says what is wrong', () => {
    expect(experimentProblem(create({ status: 'running', share: 0 }))).toBe(
      'Nobody would see it',
    );
    expect(
      experimentProblem(create({ status: 'running', share: 10 })),
    ).toBeUndefined();
  });
});
