import {
  BlockKind,
  ContentBlock,
  emptyBlock,
} from '@marketplace/core/editor/util';
import {
  Article,
  ArticleDraft,
  ArticleKind,
} from '@marketplace/entities/article/model';
import { slugify } from '@marketplace/toolkit/text';

/** What each kind usually has in it, so that nobody starts with an empty page. */
const STARTS: Readonly<Partial<Record<ArticleKind, readonly BlockKind[]>>> = {
  guide: ['text', 'heading', 'steps', 'picture', 'heading', 'questions'],
  help: ['text', 'steps', 'notice', 'questions'],
  story: ['picture', 'text', 'quote', 'heading', 'text', 'button'],
  feature: ['picture', 'text', 'heading', 'text', 'button'],
  'press-release': ['text', 'quote', 'text', 'divider', 'text'],
};

export function startBlocks(kind: ArticleKind): readonly ContentBlock[] {
  return (STARTS[kind] ?? ['text']).map((block, index) =>
    emptyBlock(block, `b${index + 1}`),
  );
}

/** A new article, which only its author sees. */
export function startArticle(
  title: string,
  { kind, language, authorId }: Pick<Article, 'kind' | 'language' | 'authorId'>,
): ArticleDraft {
  return {
    kind,
    title: title.trim(),
    slug: slugFor(title, language),
    summary: '',
    body: startBlocks(kind),
    topic: '',
    tags: [],
    language,
    authorId,
    stage: 'writing',
    translations: [],
    figures: [],
    posts: [],
    unlisted: false,
    status: 'draft',
  };
}

/** The same words again, to start the next one from. */
export function copyArticle(
  article: Article,
  title: string,
  authorId: string,
): ArticleDraft {
  const { kind, language, topic, tags, summary, picture, body } =
    article.changes ? { ...article, ...article.changes } : article;
  return {
    ...startArticle(title, { kind, language, authorId }),
    topic,
    tags,
    summary,
    body,
    ...(picture && { picture }),
    figures: article.figures,
    ...(article.customerName && { customerName: article.customerName }),
  };
}

/** Its address, from the title. Titles without a letter get one as well. */
export const slugFor = (title: string, language: string): string =>
  slugify(title, language) || 'article';
