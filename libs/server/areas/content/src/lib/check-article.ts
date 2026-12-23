import {
  Article,
  articleStamp,
  articleToEdit,
} from '@marketplace/entities/article/model';
import {
  APPROVALS,
  ArticlePerson,
  canWriteArticle,
  publishRefusal,
} from '@marketplace/content/articles/util';
import { Body, HttpError } from '@marketplace/server/http';
import { ChangeCheck } from '@marketplace/server/plugins';
import { Visitor, can } from '@marketplace/server/session';

const APPROVES = 'content.approvals.manage';
const WORDS = ['title', 'summary', 'picture', 'body', 'changes'];

/** What people change who aren't in charge of a kind of article. */
const PARTS: Readonly<Record<string, readonly string[]>> = {
  [APPROVES]: [...WORDS, 'stage', 'reviewerId', 'status', 'publishAt'],
  'content.calendar.manage': ['status', 'publishAt'],
  'content.translation-desk.manage': ['translations'],
  'content.search-engines.manage': [
    'slug',
    'searchTitle',
    'searchDescription',
    'keyword',
    'unlisted',
  ],
};

const REFUSED = {
  'not-allowed': 'Somebody has to approve this first',
  'own-words': 'Somebody else has to approve what you wrote',
} as const;

/**
 * Who may put which words online. The browser hides the buttons, but anybody
 * can send a request without one.
 */
export const checkArticle: ChangeCheck = (
  { before, changes, by },
  { configuration },
) => {
  const was = before as unknown as Article | undefined;
  const person = personOf(by);
  checkKind(was, changes, person);
  if (!changes) return undefined;
  const asks = configuration.modules.includes(APPROVALS);
  const next = { ...was, ...changes } as unknown as Article;
  const isRewritten =
    !was ||
    articleStamp(articleToEdit(next)) !== articleStamp(articleToEdit(was));
  const signed: Body = isRewritten
    ? { ...changes, editorId: person.id }
    : changes;
  if (!asks) return signed;

  checkTranslations(was, changes, person);
  if (goesOut(was, next)) {
    // Nobody can approve what nobody has seen, and sending it along hides it.
    if (!was || isRewritten || showsOther(was, next)) refuse('not-allowed');
    const refusal = publishRefusal(was, person, asks);
    if (refusal) refuse(refusal);
    return was.stage === 'approved'
      ? without(signed, ['stage', 'reviewerId'])
      : { ...signed, stage: 'approved', reviewerId: person.id };
  }
  if (!isRewritten) {
    // Who approved it isn't up to anybody afterwards.
    return next.stage === 'approved' ? without(signed, ['reviewerId']) : signed;
  }
  return {
    ...signed,
    stage: changes['stage'] === 'review' ? 'review' : 'writing',
    // What was approved isn't what would go online.
    ...(next.status === 'scheduled' && { status: 'draft' }),
  };
};

/** Readers see guides, so in a market with approvals nobody writes past them. */
export const checkGuide: ChangeCheck = ({ by }, { configuration }) => {
  if (configuration.modules.includes(APPROVALS) && !can(by, APPROVES)) {
    refuse('not-allowed');
  }
  return undefined;
};

/** Whoever may build pages can't write guides because of that. */
function checkKind(
  was: Article | undefined,
  changes: Body | undefined,
  person: ArticlePerson,
): void {
  const kinds = [was?.kind, changes?.['kind'] as Article['kind'] | undefined];
  const isTheirs = kinds.every(
    (kind) => kind === undefined || canWriteArticle(person, kind),
  );
  if (isTheirs) return;
  const names = Object.keys(changes ?? {});
  const own = Object.entries(PARTS)
    .filter(([permission]) => person.can(permission))
    .flatMap(([, fields]) => fields);
  if (!was || !names.length || !names.every((name) => own.includes(name))) {
    throw new HttpError(403, "You don't have access to this");
  }
}

/** Whether somebody would read it, now or later, who couldn't before. */
function goesOut(was: Article | undefined, next: Article): boolean {
  const isNew = (value: 'published' | 'scheduled') =>
    next.status === value && was?.status !== value;
  return (
    isNew('published') ||
    isNew('scheduled') ||
    (next.stage === 'approved' && was?.stage !== 'approved') ||
    (was?.status === 'published' &&
      next.status === 'published' &&
      articleStamp(was) !== articleStamp(next))
  );
}

/** Readers would get other words than the ones that wait for approval. */
const showsOther = (was: Article, next: Article): boolean =>
  next.status === 'published' &&
  articleStamp(next) !== articleStamp(articleToEdit(was));

/** Those are online at once. The desk for them has its own checks. */
function checkTranslations(
  was: Article | undefined,
  { translations }: Body,
  { can }: ArticlePerson,
): void {
  const isSame =
    translations === undefined ||
    JSON.stringify(translations) === JSON.stringify(was?.translations ?? []);
  if (isSame || was?.status !== 'published') return;
  if (!can(APPROVES) && !can('content.translation-desk.manage')) {
    refuse('not-allowed');
  }
}

const personOf = (visitor: Visitor): ArticlePerson => ({
  id: visitor.user?.id ?? '',
  can: (permission) => can(visitor, permission),
});

function refuse(why: keyof typeof REFUSED): never {
  throw new HttpError(403, REFUSED[why]);
}

const without = (body: Body, fields: readonly string[]): Body =>
  Object.fromEntries(
    Object.entries(body).filter(([name]) => !fields.includes(name)),
  );
