/** One of a few answers. The label is in English, for the `text` pipe. */
export interface ArticleOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type ArticleStatus = 'draft' | 'scheduled' | 'published' | 'archived';

/** In the order things usually go. */
export const ARTICLE_STATUSES: readonly ArticleOption<ArticleStatus>[] = [
  { value: 'draft', label: 'Draft', tone: 'neutral' },
  { value: 'scheduled', label: 'Scheduled', tone: 'warning' },
  { value: 'published', label: 'Online', tone: 'success' },
  { value: 'archived', label: 'Archived', tone: 'neutral' },
];

export type ArticleKind =
  | 'guide'
  | 'news'
  | 'page'
  | 'help'
  | 'story'
  | 'feature'
  | 'press-release'
  | 'social';

export const ARTICLE_KIND_OPTIONS: readonly ArticleOption<ArticleKind>[] = [
  { value: 'guide', label: 'Guide', tone: 'primary' },
  { value: 'news', label: 'News', tone: 'neutral' },
  { value: 'page', label: 'Page', tone: 'primary' },
  { value: 'help', label: 'Help', tone: 'neutral' },
  { value: 'story', label: 'Customer story', tone: 'success' },
  { value: 'feature', label: 'Feature', tone: 'neutral' },
  { value: 'press-release', label: 'Press release', tone: 'neutral' },
  { value: 'social', label: 'Social post', tone: 'neutral' },
];

export type ArticleStage = 'writing' | 'review' | 'approved';

export const ARTICLE_STAGE_OPTIONS: readonly ArticleOption<ArticleStage>[] = [
  { value: 'writing', label: 'Being written', tone: 'neutral' },
  { value: 'review', label: 'Waiting for approval', tone: 'warning' },
  { value: 'approved', label: 'Approved', tone: 'success' },
];

/** How to show an answer: `articleOption(ARTICLE_STATUSES, article.status)`. */
export function articleOption<Value extends string>(
  options: readonly ArticleOption<Value>[],
  value: Value,
): ArticleOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
