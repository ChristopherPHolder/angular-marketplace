import type { Phrase } from '@marketplace/core/localization/util';
import { ApprovalChain, ApprovalLevel } from './approval-chain';

export interface ChainProblem extends Phrase {
  readonly level: 'error' | 'hint';
  /** The level it is about. */
  readonly levelId?: string;
}

/** What would go wrong once somebody asks. */
export function checkChain(chain: ApprovalChain): readonly ChainProblem[] {
  const { levels, standIns, ownRequests } = chain;
  if (!levels.length)
    return [{ level: 'error', text: 'Add somebody who decides' }];
  const problems = levels.flatMap((one, index) =>
    checkLevel(one, levels.slice(0, index), ownRequests),
  );
  if (levels.every(({ above }) => above !== undefined)) {
    problems.push({
      level: 'hint',
      text: 'Up to {amount}, nobody is asked',
      values: { amount: Math.min(...levels.map(({ above = 0 }) => above)) },
    });
  }
  if (Object.entries(standIns).some(([id, other]) => id === other)) {
    problems.push({
      level: 'error',
      text: 'Nobody can stand in for themselves',
    });
  }
  return problems;
}

export function isChainReady(problems: readonly ChainProblem[]): boolean {
  return !problems.some(({ level }) => level === 'error');
}

function checkLevel(
  { id, people, need, silence }: ApprovalLevel,
  before: readonly ApprovalLevel[],
  ownRequests: ApprovalChain['ownRequests'],
): ChainProblem[] {
  const problem = (
    level: ChainProblem['level'],
    text: string,
  ): ChainProblem => ({ level, text, levelId: id });
  if (!people.length) return [problem('error', 'Choose who decides here')];
  const problems: ChainProblem[] = [];
  if (
    before.some((one) => one.people.some((person) => people.includes(person)))
  ) {
    problems.push(problem('hint', 'Somebody is asked twice'));
  }
  if (people.length === 1 && ownRequests === 'never') {
    problems.push(
      problem(
        'hint',
        'When this person asks for something, it is declined. Add a second one',
      ),
    );
  }
  if (people.length > 1 && need === 'one' && silence === 'go-on') {
    problems.push(problem('hint', 'This level never really stops anything'));
  }
  return problems;
}
