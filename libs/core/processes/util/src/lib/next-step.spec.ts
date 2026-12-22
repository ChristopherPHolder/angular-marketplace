import { NextStep, sharedSteps } from './next-step';

type Status = 'accepted' | 'declined';

describe(sharedSteps, () => {
  const ACCEPT: NextStep<Status> = { value: 'accepted', label: 'Accept' };
  const DECLINE: NextStep<Status> = {
    value: 'declined',
    label: 'Decline',
    isFinal: true,
  };

  it('counts for how many each step is possible', () => {
    const offers = [[ACCEPT, DECLINE], [DECLINE], []];

    expect(sharedSteps(offers, (steps) => steps)).toEqual([
      { ...ACCEPT, count: 1 },
      { ...DECLINE, count: 2 },
    ]);
  });

  it('has nothing for nobody', () => {
    expect(sharedSteps([], () => [ACCEPT])).toEqual([]);
  });
});
