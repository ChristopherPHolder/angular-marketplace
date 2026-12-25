import { Effect } from 'effect';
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
import { Body, Forbidden, Item, noAccess } from '@marketplace/server/http';
import { AreaMarket, MarketWish } from '@marketplace/server/plugins';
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
export const checkArticle = Effect.fn('checkArticle')(function* (
  { before, changes, by }: MarketWish,
  { configuration }: AreaMarket,
) {
  const was = before as (Item & Article) | undefined;
  const person = personOf(by);
  if (!mayTouch(was, changes, person)) return yield* noAccess();
  if (!changes) return undefined;
  const asks = (yield* configuration).modules.includes(APPROVALS);
  const next = { ...was, ...changes } as Item & Article;
  const isRewritten =
    !was ||
    articleStamp(articleToEdit(next)) !== articleStamp(articleToEdit(was));
  const signed: Body = isRewritten
    ? { ...changes, editorId: person.id }
    : changes;
  if (!asks) return signed;

  if (!mayTranslate(was, changes, person)) return yield* refuse('not-allowed');
  if (goesOut(was, next)) {
    // Nobody can approve what nobody has seen, and sending it along hides it.
    if (!was || isRewritten || showsOther(was, next)) {
      return yield* refuse('not-allowed');
    }
    const refusal = publishRefusal(was, person, asks);
    if (refusal) return yield* refuse(refusal);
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
});

/** Readers see guides, so in a market with approvals nobody writes past them. */
export const checkGuide = Effect.fn('checkGuide')(function* (
  { by }: MarketWish,
  { configuration }: AreaMarket,
) {
  const { modules } = yield* configuration;
  if (modules.includes(APPROVALS) && !can(by, APPROVES)) {
    return yield* refuse('not-allowed');
  }
});

/** Whoever may build pages can't write guides because of that. */
function mayTouch(
  was: Article | undefined,
  changes: Body | undefined,
  person: ArticlePerson,
): boolean {
  const kinds = [was?.kind, changes?.['kind'] as Article['kind'] | undefined];
  const isTheirs = kinds.every(
    (kind) => kind === undefined || canWriteArticle(person, kind),
  );
  if (isTheirs) return true;
  const names = Object.keys(changes ?? {});
  const own = Object.entries(PARTS)
    .filter(([permission]) => person.can(permission))
    .flatMap(([, fields]) => fields);
  return (
    was !== undefined &&
    names.length > 0 &&
    names.every((name) => own.includes(name))
  );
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
function mayTranslate(
  was: Article | undefined,
  { translations }: Body,
  { can }: ArticlePerson,
): boolean {
  const isSame =
    translations === undefined ||
    JSON.stringify(translations) === JSON.stringify(was?.translations ?? []);
  return (
    isSame ||
    was?.status !== 'published' ||
    can(APPROVES) ||
    can('content.translation-desk.manage')
  );
}

const personOf = (visitor: Visitor): ArticlePerson => ({
  id: visitor.user?.id ?? '',
  can: (permission) => can(visitor, permission),
});

const refuse = (why: keyof typeof REFUSED) =>
  new Forbidden({ message: REFUSED[why] });

const without = (body: Body, fields: readonly string[]): Body =>
  Object.fromEntries(
    Object.entries(body).filter(([name]) => !fields.includes(name)),
  );
