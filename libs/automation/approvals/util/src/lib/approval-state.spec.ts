import {
  ApprovalChain,
  ApprovalLevel,
  nextLevelId,
  readChain,
} from './approval-chain';
import {
  ApprovalAnswer,
  approvalState,
  canAnswerFor,
  levelsFor,
} from './approval-state';
import { checkChain, isChainReady } from './check-chain';

const level = (
  id: string,
  people: readonly string[],
  more: Partial<ApprovalLevel> = {},
): ApprovalLevel => ({
  id,
  name: id,
  people,
  need: 'one',
  hours: 24,
  silence: 'remind',
  ...more,
});
const chain: ApprovalChain = {
  levels: [
    level('l1', ['ada', 'milo']),
    level('l2', ['noor', 'juno'], { need: 'all', above: 1000 }),
  ],
  standIns: { noor: 'milo' },
  ownRequests: 'never',
};
const yes = (
  levelId: string,
  personId: string,
  at = '2026-03-09T10:00:00Z',
): ApprovalAnswer => ({
  levelId,
  personId,
  answeredById: personId,
  answer: 'approved',
  at,
});
const NOW = new Date('2026-03-09T12:00:00Z');
const state = (
  answers: readonly ApprovalAnswer[],
  {
    of = chain,
    now = NOW,
    ...more
  }: {
    of?: ApprovalChain;
    now?: Date;
    amount?: number;
    requestedById?: string;
  } = {},
) =>
  approvalState(
    of,
    { startedAt: '2026-03-09T08:00:00Z', answers, ...more },
    now,
  );

describe(approvalState, () => {
  it('asks level after level, as far as the amount needs', () => {
    expect(levelsFor(chain, 1000)).toHaveLength(1);
    expect(state([], { amount: 50 })).toMatchObject({
      status: 'waiting',
      level: { id: 'l1' },
      waitingFor: ['ada', 'milo'],
    });
    expect(state([yes('l1', 'ada')], { amount: 50 }).status).toBe('approved');
    expect(state([yes('l1', 'ada')], { amount: 5000 })).toMatchObject({
      status: 'waiting',
      waitingFor: ['noor', 'juno'],
    });
    expect(
      state([yes('l1', 'ada'), yes('l2', 'noor')], { amount: 5000 }).waitingFor,
    ).toEqual(['juno']);
  });

  it('ends with the first no', () => {
    const no = { ...yes('l1', 'milo'), answer: 'declined' as const };

    expect(state([yes('l1', 'ada'), no])).toMatchObject({
      status: 'declined',
      level: { id: 'l1' },
    });
  });

  it('counts nobody twice, and nobody who wasn’t asked', () => {
    const most = {
      ...chain,
      levels: [level('l1', ['ada', 'milo', 'noor'], { need: 'most' })],
    };

    expect(
      state([yes('l1', 'ada'), yes('l1', 'ada')], { of: most }).status,
    ).toBe('waiting');
    expect(
      state([yes('l1', 'ada'), yes('l1', 'somebody')], { of: most }).status,
    ).toBe('waiting');
    expect(
      state([yes('l1', 'ada'), yes('l1', 'noor')], { of: most }).status,
    ).toBe('approved');
  });

  it('never lets somebody decide about their own request', () => {
    const alone = { ...chain, levels: [level('l1', ['ada'])] };

    expect(state([yes('l1', 'ada')], { requestedById: 'ada' })).toMatchObject({
      status: 'waiting',
      waitingFor: ['milo'],
    });
    expect(state([], { of: alone, requestedById: 'ada' }).status).toBe(
      'declined',
    );
    expect(
      state([yes('l1', 'ada')], {
        of: { ...alone, ownRequests: 'allowed' },
        requestedById: 'ada',
      }).status,
    ).toBe('approved');
  });

  it('does what was agreed when nobody answers', () => {
    const late = new Date('2026-03-10T09:00:00Z');
    const silent = (silence: ApprovalLevel['silence']) =>
      state([], {
        of: {
          ...chain,
          levels: [level('l1', ['ada'], { silence }), level('l2', ['noor'])],
        },
        now: late,
      });

    expect(silent('remind')).toMatchObject({
      status: 'waiting',
      level: { id: 'l1' },
      isLate: true,
    });
    expect(silent('decline').status).toBe('declined');
    expect(silent('go-on')).toMatchObject({
      level: { id: 'l2' },
      isLate: false,
      answerBy: '2026-03-11T08:00:00.000Z',
    });
  });
});

describe(canAnswerFor, () => {
  it('lets a stand-in answer, but not for their own request', () => {
    const waiting = state([yes('l1', 'ada')], { amount: 5000 });

    expect(canAnswerFor(chain, waiting, 'juno')).toBe('juno');
    expect(canAnswerFor(chain, waiting, 'milo')).toBe('noor');
    expect(canAnswerFor(chain, waiting, 'milo', 'milo')).toBeUndefined();
    expect(canAnswerFor(chain, waiting, 'ada')).toBeUndefined();
  });
});

describe(checkChain, () => {
  it('finds what would go wrong later', () => {
    const texts = (of: ApprovalChain) => checkChain(of).map(({ text }) => text);

    expect(checkChain(chain)).toEqual([]);
    expect(texts({ ...chain, levels: [] })).toEqual([
      'Add somebody who decides',
    ]);
    expect(texts({ ...chain, levels: [level('l1', [])] })).toEqual([
      'Choose who decides here',
    ]);
    expect(texts({ ...chain, levels: [chain.levels[1]] })).toEqual([
      'Up to {amount}, nobody is asked',
    ]);
    expect(
      texts({
        ...chain,
        levels: [level('l1', ['ada', 'milo']), level('l2', ['ada', 'noor'])],
      }),
    ).toEqual(['Somebody is asked twice']);
    expect(
      isChainReady(checkChain({ ...chain, standIns: { ada: 'ada' } })),
    ).toBe(false);
  });
});

describe(readChain, () => {
  it('is careful with what it doesn’t understand', () => {
    const read = readChain({
      levels: [{ people: ['ada', 'ada', 4], need: 'nobody', hours: -1 }],
      ownRequests: 'sure',
    });

    expect(read).toEqual({
      levels: [
        {
          id: 'l1',
          name: '',
          people: ['ada'],
          need: 'all',
          hours: 48,
          silence: 'remind',
        },
      ],
      standIns: {},
      ownRequests: 'never',
    });
    expect(nextLevelId(read)).toBe('l2');
  });
});
