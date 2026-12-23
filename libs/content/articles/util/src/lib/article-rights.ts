import { Article, ArticleKind } from '@marketplace/entities/article/model';

/** As much about somebody as it takes to say what they may do. */
export interface ArticlePerson {
  readonly id: string;
  readonly can: (permission: string) => boolean;
}

/** The module that makes a market ask somebody else before words go online. */
export const APPROVALS = 'content/approvals';
const APPROVES = 'content.approvals.manage';

/** Whoever builds pages or writes posts isn't in charge of the guides. */
export function canWriteArticle(
  { can }: Pick<ArticlePerson, 'can'>,
  kind?: ArticleKind,
): boolean {
  return (
    can('content.articles.manage') ||
    (kind !== undefined &&
      ((kind === 'page' && can('content.page-builder.manage')) ||
        (kind === 'social' && can('content.social-posts.manage'))))
  );
}

/** Why somebody can't put the article online as it is now. */
export type PublishRefusal = 'not-allowed' | 'own-words';

/**
 * Without approvals, whoever writes also publishes. With them it takes somebody
 * who may approve, and who neither wrote it nor changed it last. Once approved,
 * anybody who writes can put it online, until a word changes.
 */
export function publishRefusal(
  article: Pick<Article, 'kind' | 'stage' | 'authorId' | 'editorId'>,
  person: ArticlePerson,
  asksForApproval: boolean,
): PublishRefusal | undefined {
  const { kind, stage, authorId, editorId } = article;
  if (!asksForApproval || stage === 'approved') {
    const canGoOn = canWriteArticle(person, kind) || person.can(APPROVES);
    return canGoOn ? undefined : 'not-allowed';
  }
  if (!person.can(APPROVES)) return 'not-allowed';
  return [authorId, editorId].includes(person.id) ? 'own-words' : undefined;
}

/** Whether the clock may put it online: its time has come, and nobody has to look at it any more. */
export function isDue(
  { status, publishAt = '' }: Pick<Article, 'status' | 'publishAt'>,
  now: number,
): boolean {
  return status === 'scheduled' && Date.parse(publishAt) <= now;
}
