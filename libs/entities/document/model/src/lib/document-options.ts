/** One of a few answers. The label is in English, for the `text` pipe. */
export interface DocumentOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type DocumentStatus =
  | 'draft'
  | 'review'
  | 'final'
  | 'expired'
  | 'archived'
  | 'deleted';

/** In the order things usually go. */
export const DOCUMENT_STATUSES: readonly DocumentOption<DocumentStatus>[] = [
  { value: 'draft', label: 'Draft', tone: 'neutral' },
  { value: 'review', label: 'In review', tone: 'warning' },
  { value: 'final', label: 'Final', tone: 'success' },
  { value: 'expired', label: 'Expired', tone: 'danger' },
  { value: 'archived', label: 'Archived', tone: 'neutral' },
  { value: 'deleted', label: 'Deleted', tone: 'neutral' },
];

export type DocumentKind =
  | 'contract'
  | 'certificate'
  | 'policy'
  | 'handbook'
  | 'record'
  | 'report';

export const DOCUMENT_KIND_OPTIONS: readonly DocumentOption<DocumentKind>[] = [
  { value: 'contract', label: 'Contract', tone: 'primary' },
  { value: 'certificate', label: 'Certificate', tone: 'success' },
  { value: 'policy', label: 'Policy', tone: 'warning' },
  { value: 'handbook', label: 'Handbook page', tone: 'neutral' },
  { value: 'record', label: 'Record', tone: 'neutral' },
  { value: 'report', label: 'Report', tone: 'primary' },
];

export type DocumentVisibility =
  | 'certain'
  | 'company'
  | 'signed-in'
  | 'everyone';

export const DOCUMENT_VISIBILITY_OPTIONS: readonly DocumentOption<DocumentVisibility>[] =
  [
    { value: 'certain', label: 'Only certain people', tone: 'danger' },
    { value: 'company', label: 'Everybody who works here', tone: 'warning' },
    { value: 'signed-in', label: 'Everybody with an account', tone: 'primary' },
    { value: 'everyone', label: 'Everyone', tone: 'success' },
  ];

export type DocumentAboutKind = 'item' | 'company' | 'user' | 'store';

export const DOCUMENT_ABOUT_KIND_OPTIONS: readonly DocumentOption<DocumentAboutKind>[] =
  [
    { value: 'item', label: 'Item', tone: 'neutral' },
    { value: 'company', label: 'Company', tone: 'neutral' },
    { value: 'user', label: 'Person', tone: 'neutral' },
    { value: 'store', label: 'Store', tone: 'neutral' },
  ];

/** How to show an answer: `documentOption(DOCUMENT_STATUSES, document.status)`. */
export function documentOption<Value extends string>(
  options: readonly DocumentOption<Value>[],
  value: Value,
): DocumentOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
