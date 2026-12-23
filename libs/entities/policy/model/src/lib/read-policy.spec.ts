import { readPolicy } from './read-policy';
import { policyWords, selectPolicies } from './select-policies';
import type { Policy } from './policy';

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

describe(readPolicy, () => {
  it('reads what we send, and nothing else', () => {
    expect(readPolicy({ ...policy, surprise: true })).toEqual(policy);
  });

  it('refuses it without title', () => {
    expect(readPolicy({ ...policy, title: undefined })).toBeUndefined();
    expect(readPolicy({ ...policy, status: 'made-up' })).toBeUndefined();
    expect(readPolicy('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readPolicy({ ...policy, reviewAt: Symbol() })).toEqual(policy);
  });
});

describe(selectPolicies, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...policy, id: `demo:${id}` }));
    const all = [policy, ...others];

    expect(policyWords(policy)).toContain('Returns');
    expect(
      selectPolicies(all, { text: 'returns', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectPolicies(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectPolicies(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
