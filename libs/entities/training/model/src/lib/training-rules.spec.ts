import type { Training } from './training';
import {
  canTrainingBecome,
  isTrainingLapsed,
  isTrainingOpen,
  nextTrainingStatuses,
  trainingProblem,
} from './training-rules';

const training: Training = {
  id: 'demo:1',
  status: 'open',
  title: 'Fire safety',
  userId: 'demo:1',
  userName: 'Somebody',
  topic: 'safety',
  hours: 1,
  required: false,
  dueAt: '2026-03-09T12:00:00Z',
  validMonths: 6,
};
const create = (changes: Partial<Training> = {}): Training => ({
  ...training,
  ...changes,
});

describe('the rules of a training', () => {
  it('goes from open only where it may', () => {
    const one = create({ status: 'open' });

    expect(nextTrainingStatuses(one)).toEqual(['booked', 'passed']);
    expect(canTrainingBecome(one, 'booked')).toBe(true);
  });

  it('knows when there is nothing left to do', () => {
    expect(isTrainingOpen(create({ status: 'open' }))).toBe(true);
    expect(isTrainingOpen(create({ status: 'passed' }))).toBe(false);
  });

  it('lapses after its months', () => {
    const training = create({
      passedAt: '2025-01-10T00:00:00Z',
      validMonths: 12,
    });

    expect(isTrainingLapsed(training, new Date('2026-02-01T00:00:00Z'))).toBe(
      true,
    );
    expect(isTrainingLapsed(training, new Date('2025-12-01T00:00:00Z'))).toBe(
      false,
    );
  });

  it('knows when it was passed', () => {
    expect(
      trainingProblem(create({ status: 'passed', passedAt: undefined })),
    ).toBe('Say when it was passed');
  });
});
