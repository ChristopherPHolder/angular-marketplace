import { currentRunStep, runDuration, triedAgain } from './workflow-run-rules';

describe('the rules of a run', () => {
  const step = {
    stepId: 'a',
    name: 'A step',
    type: 'action',
    result: 'done',
    startedAt: '2026-03-09T12:00:00Z',
    milliseconds: 40,
    attempts: 1,
  };

  it('knows where it is', () => {
    const failed = { ...step, stepId: 'b', result: 'failed' };

    expect(
      currentRunStep({
        steps: [step, failed, { ...step, stepId: 'c', result: 'skipped' }],
      }),
    ).toBe(failed);
    expect(currentRunStep({ steps: [step] })).toBe(step);
    expect(currentRunStep({ steps: [] })).toBeUndefined();
  });

  it('adds up how long it worked and finds what was tried again', () => {
    const slow = { ...step, milliseconds: 900, attempts: 3 };

    expect(runDuration({ steps: [step, slow] })).toBe(940);
    expect(triedAgain({ steps: [step, slow] })).toEqual([slow]);
  });
});
