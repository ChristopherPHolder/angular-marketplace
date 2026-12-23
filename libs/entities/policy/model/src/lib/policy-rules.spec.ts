import type { Policy } from './policy';
import {
  canPolicyBecome,
  isPolicyOpen,
  nextPolicyStatuses,
  policyProblem,
} from './policy-rules';

const policy: Policy = {
  id: 'demo:1',
  status: 'draft',
  title: 'Returns',
  area: 'selling',
  summary: 'Fourteen days to send it back.',
  ownerId: 'demo:1',
  ownerName: 'Somebody',
  version: 1,
  effectiveAt: '2026-03-09T12:00:00Z',
};
const create = (changes: Partial<Policy> = {}): Policy => ({
  ...policy,
  ...changes,
});

describe('the rules of a policy', () => {
  it('goes from draft only where it may', () => {
    const one = create({ status: 'draft' });

    expect(nextPolicyStatuses(one)).toEqual(['review']);
    expect(canPolicyBecome(one, 'review')).toBe(true);
    expect(canPolicyBecome(one, 'published')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isPolicyOpen(create({ status: 'draft' }))).toBe(true);
    expect(isPolicyOpen(create({ status: 'retired' }))).toBe(false);
  });

  it('says what is wrong', () => {
    expect(policyProblem(create({ summary: '' }))).toBe(
      'Say in short what it is about',
    );
    expect(policyProblem(create({}))).toBeUndefined();
  });
});
