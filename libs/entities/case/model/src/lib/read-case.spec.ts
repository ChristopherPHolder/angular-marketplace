import { readCase } from './read-case';
import { caseWords, selectCases } from './select-cases';
import type { Case } from './case';

const supportCase: Case = {
  id: 'demo:1',
  status: 'new',
  number: 'C-501',
  subject: 'I can’t sign in',
  text: 'I tried it twice and get the same message.',
  topic: 'account',
  priority: 'low',
  openedById: 'demo:1',
  openedByName: 'Somebody',
  openedAt: '2026-03-09T12:00:00Z',
  updatedAt: '2026-03-09T12:00:00Z',
};

describe(readCase, () => {
  it('reads what we send, and nothing else', () => {
    expect(readCase({ ...supportCase, surprise: true })).toEqual(supportCase);
  });

  it('refuses it without number', () => {
    expect(readCase({ ...supportCase, number: undefined })).toBeUndefined();
    expect(readCase({ ...supportCase, status: 'made-up' })).toBeUndefined();
    expect(readCase('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readCase({ ...supportCase, satisfaction: Symbol() })).toEqual(
      supportCase,
    );
  });
});

describe(selectCases, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({
      ...supportCase,
      id: `demo:${id}`,
    }));
    const all = [supportCase, ...others];

    expect(caseWords(supportCase)).toContain('C-501');
    expect(
      selectCases(all, { text: 'c-501', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectCases(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectCases(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
