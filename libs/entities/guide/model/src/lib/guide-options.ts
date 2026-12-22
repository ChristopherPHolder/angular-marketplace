/** One of a few answers. The label is in English, for the `text` pipe. */
export interface GuideOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type GuideStatus = 'draft' | 'published' | 'archived';

/** In the order things usually go. */
export const GUIDE_STATUSES: readonly GuideOption<GuideStatus>[] = [
  { value: 'draft', label: 'Draft', tone: 'neutral' },
  { value: 'published', label: 'Published', tone: 'success' },
  { value: 'archived', label: 'Archived', tone: 'neutral' },
];

export type GuideKind = 'article' | 'checklist' | 'video' | 'event';

export const GUIDE_KIND_OPTIONS: readonly GuideOption<GuideKind>[] = [
  { value: 'article', label: 'Article', tone: 'neutral' },
  { value: 'checklist', label: 'Checklist', tone: 'primary' },
  { value: 'video', label: 'Video', tone: 'neutral' },
  { value: 'event', label: 'Event', tone: 'success' },
];

/** How to show an answer: `guideOption(GUIDE_STATUSES, guide.status)`. */
export function guideOption<Value extends string>(
  options: readonly GuideOption<Value>[],
  value: Value,
): GuideOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
