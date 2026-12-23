import type { Recall } from './recall';
import {
  canRecallBecome,
  isRecallOpen,
  nextRecallStatuses,
  recallProblem,
  recallProgress,
} from './recall-rules';

const recall: Recall = {
  id: 'demo:1',
  status: 'draft',
  title: 'Loose handle on a pan',
  number: 'R-401',
  itemId: 'demo:1',
  itemName: 'Somebody',
  risk: 'low',
  reason: 'A screw can come loose.',
  remedy: 'refund',
  batches: ['B-26-04'],
  sold: 10,
  returned: 0,
  ownerId: 'demo:1',
  ownerName: 'Somebody',
};
const create = (changes: Partial<Recall> = {}): Recall => ({
  ...recall,
  ...changes,
});

describe('the rules of a recall', () => {
  it('goes from draft only where it may', () => {
    const one = create({ status: 'draft' });

    expect(nextRecallStatuses(one)).toEqual(['open', 'cancelled']);
    expect(canRecallBecome(one, 'open')).toBe(true);
    expect(canRecallBecome(one, 'done')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isRecallOpen(create({ status: 'draft' }))).toBe(true);
    expect(isRecallOpen(create({ status: 'done' }))).toBe(false);
  });

  it('counts what came back', () => {
    expect(recallProgress({ sold: 40, returned: 10 })).toBe(25);
    expect(recallProgress({ sold: 0, returned: 0 })).toBe(0);
  });

  it('only runs once people know what to do', () => {
    const recall = create({
      status: 'open',
      sold: 10,
      returned: 0,
      instructions: undefined,
    });

    expect(recallProblem(recall)).toBe('Tell people what to do first');
    expect(
      recallProblem({ ...recall, instructions: 'Bring it back.' }),
    ).toBeUndefined();
    expect(recallProblem({ ...recall, status: 'draft', returned: 11 })).toBe(
      'More came back than were sold',
    );
  });
});
