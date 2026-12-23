import type { Picture } from '@marketplace/core/media/util';
import type { ContentBlock } from '@marketplace/core/editor/util';
import type {
  ArticleKind,
  ArticleStage,
  ArticleStatus,
} from './article-options';

export interface ArticleText {
  readonly title: string;
  readonly summary: string;
  readonly picture?: Picture;
  readonly body: readonly ContentBlock[];
}

export interface ArticleTranslation {
  readonly language: string;
  readonly title: string;
  readonly summary: string;
  readonly body: readonly ContentBlock[];
  readonly basedOn: string;
  readonly checked: boolean;
}

export interface ArticleFigure {
  readonly value: string;
  readonly label: string;
}

export interface ArticlePost {
  readonly channel: string;
  readonly text: string;
}

/** One article, whichever source it comes from. */
export interface Article {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: ArticleStatus;
  readonly kind: ArticleKind;
  readonly title: string;
  readonly slug: string;
  readonly summary: string;
  readonly picture?: Picture;
  readonly body: readonly ContentBlock[];
  readonly topic: string;
  readonly tags: readonly string[];
  readonly language: string;
  readonly authorId: string;
  readonly authorName: string;
  readonly editorId?: string;
  readonly editorName?: string;
  readonly reviewerId?: string;
  readonly reviewerName?: string;
  readonly stage?: ArticleStage;
  readonly changes?: ArticleText;
  readonly translations: readonly ArticleTranslation[];
  readonly customerName?: string;
  readonly figures: readonly ArticleFigure[];
  readonly posts?: readonly ArticlePost[];
  readonly searchTitle?: string;
  readonly searchDescription?: string;
  readonly keyword?: string;
  readonly unlisted: boolean;
  readonly publishAt?: string;
  readonly publishedAt?: string;
  readonly updatedAt: string;
  readonly views: number;
  readonly guideId?: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type ArticleDraft = Omit<
  Article,
  | 'id'
  | 'authorName'
  | 'editorName'
  | 'reviewerName'
  | 'publishedAt'
  | 'updatedAt'
  | 'views'
  | 'guideId'
  | 'status'
> & {
  /** Without it, a new one starts as `draft`. */
  readonly status?: ArticleStatus;
};
