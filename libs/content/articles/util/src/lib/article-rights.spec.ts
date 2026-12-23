import { Article } from '@marketplace/entities/article/model';
import { canWriteArticle, isDue, publishRefusal } from './article-rights';
import { startArticle } from './start-article';

const person = (id: string, ...permissions: string[]) => ({
  id,
  can: (permission: string) => permissions.includes(permission),
});
const WRITES = 'content.articles.manage';
const APPROVES = 'content.approvals.manage';
const guide = (changes: Partial<Article> = {}) => ({
  ...startArticle('Lamps', { kind: 'guide', language: 'en', authorId: 'ada' }),
  ...changes,
});

describe(canWriteArticle, () => {
  it('keeps whoever builds pages out of the guides', () => {
    const builder = person('bo', 'content.page-builder.manage');

    expect(canWriteArticle(builder, 'page')).toBe(true);
    expect(canWriteArticle(builder, 'guide')).toBe(false);
    expect(canWriteArticle(builder)).toBe(false);
    expect(canWriteArticle(person('ada', WRITES), 'page')).toBe(true);
  });
});

describe(publishRefusal, () => {
  it('lets everybody who writes publish where nobody approves', () => {
    expect(publishRefusal(guide(), person('ada', WRITES), false)).toBe(
      undefined,
    );
    expect(publishRefusal(guide(), person('bo'), false)).toBe('not-allowed');
  });

  it('takes somebody else where approval is asked for', () => {
    const refusal =
      (...permissions: string[]) =>
      (id: string) =>
        publishRefusal(
          guide({ editorId: 'cleo' }),
          person(id, ...permissions),
          true,
        );

    expect(refusal(WRITES)('bo')).toBe('not-allowed');
    expect(refusal(WRITES, APPROVES)('ada')).toBe('own-words');
    expect(refusal(WRITES, APPROVES)('cleo')).toBe('own-words');
    expect(refusal(APPROVES)('bo')).toBe(undefined);
  });

  it('lets writers put online what was approved', () => {
    const approved = guide({ stage: 'approved' });

    expect(publishRefusal(approved, person('ada', WRITES), true)).toBe(
      undefined,
    );
  });
});

it('is due once its time has come, and only when it is planned', () => {
  const publishAt = '2026-03-01T08:00:00Z';
  const at = Date.parse(publishAt);

  expect(isDue({ status: 'scheduled', publishAt }, at)).toBe(true);
  expect(isDue({ status: 'scheduled', publishAt }, at - 1)).toBe(false);
  expect(isDue({ status: 'draft', publishAt }, at)).toBe(false);
  expect(isDue({ status: 'scheduled' }, at)).toBe(false);
});
