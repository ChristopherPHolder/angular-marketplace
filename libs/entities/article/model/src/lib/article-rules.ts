import type { Article, ArticleTranslation } from './article';
import type { ArticleStatus } from './article-options';

/** What to call one, in a list or a page title. */
export function articleTitle(article: Article): string {
  return article.title;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<ArticleStatus, readonly ArticleStatus[]>> = {
  draft: ['scheduled', 'published', 'archived'],
  scheduled: ['draft', 'published'],
  published: ['archived'],
  archived: ['draft', 'published'],
};

const OPEN: readonly ArticleStatus[] = ['draft', 'scheduled'];

export function nextArticleStatuses({
  status,
}: Pick<Article, 'status'>): readonly ArticleStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canArticleBecome(
  { status }: Pick<Article, 'status'>,
  next: ArticleStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isArticleOpen({ status }: Pick<Article, 'status'>): boolean {
  return OPEN.includes(status);
}

/** The part of it that people write and read. */
export type ArticleWords = Pick<
  Article,
  'title' | 'summary' | 'picture' | 'body'
>;

const wordsOf = ({
  title,
  summary,
  picture,
  body,
}: ArticleWords): ArticleWords => ({ title, summary, picture, body });

/** What an editor works on: what is online already, with the changes nobody else sees yet. */
export function articleToEdit(article: Article): ArticleWords {
  return wordsOf(article.changes ?? article);
}

export function hasUnpublishedChanges(article: Article): boolean {
  return (
    Boolean(article.changes) &&
    articleStamp(articleToEdit(article)) !== articleStamp(article)
  );
}

/** What has to change so that everybody sees what the editor sees. */
export function publishArticle(article: Article): Partial<Article> {
  const words = articleToEdit(article);
  // The same words twice mean that nothing is waiting, see the source.
  return {
    ...words,
    ...(article.changes && { changes: words }),
    status: 'published',
  };
}

/** Short, and another one as soon as a word or picture is. Says what a translation was made from. */
export function articleStamp({
  title,
  summary,
  picture,
  body,
}: ArticleWords): string {
  let hash = 0x811c9dc5;
  for (const letter of JSON.stringify([title, summary, picture?.src, body])) {
    hash = Math.imul(hash ^ letter.charCodeAt(0), 0x01000193);
  }
  return (hash >>> 0).toString(36);
}

export type TranslationState = 'missing' | 'outdated' | 'unchecked' | 'done';

/** How far one language is. The language it was written in is always done. */
export function translationState(
  article: Article,
  language: string,
): TranslationState {
  if (language === article.language) return 'done';
  const translation = article.translations.find(
    (one) => one.language === language,
  );
  if (!translation?.title) return 'missing';
  if (translation.basedOn !== articleStamp(article)) return 'outdated';
  return translation.checked ? 'done' : 'unchecked';
}

/** In somebody's language, or as it was written when nobody translated and checked it. */
export function articleIn(
  article: Article,
  language: string,
): ArticleWords & Pick<Article, 'language'> {
  const [short] = language.split('-');
  const known: ArticleTranslation | undefined = article.translations.find(
    (one) => one.checked && one.title && one.language === short,
  );
  if (!known || short === article.language)
    return { ...wordsOf(article), language: article.language };
  const { title, summary, body } = known;
  return { title, summary, body, picture: article.picture, language: short };
}

/** Why it can't be like this. */
export function articleProblem(after: Article): string | undefined {
  const { title, slug, status, publishAt, kind, body, posts } = after;
  if (!title.trim()) return 'It needs a title';
  if (!/^[\p{Ll}\d]+(-[\p{Ll}\d]+)*$/u.test(slug))
    return 'The address can only have small letters, numbers and dashes';
  if (status === 'scheduled' && !publishAt) return 'Say when it goes online';
  if (status !== 'published' && status !== 'scheduled') return undefined;
  if (kind === 'social' ? !posts?.length : !body.length)
    return 'There is nothing in it yet';
  return undefined;
}
