import type { Money } from '@marketplace/toolkit/money';
import type {
  DocumentAboutKind,
  DocumentKind,
  DocumentStatus,
  DocumentVisibility,
} from './document-options';

/** One document, whichever source it comes from. */
export interface Document {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: DocumentStatus;
  readonly title: string;
  readonly number: string;
  readonly kind: DocumentKind;
  readonly visibility?: DocumentVisibility;
  readonly readerIds?: readonly string[];
  readonly summary?: string;
  readonly text?: string;
  readonly fileName?: string;
  readonly aboutKind?: DocumentAboutKind;
  readonly aboutId?: string;
  readonly aboutName?: string;
  readonly ownerId?: string;
  readonly ownerName?: string;
  readonly version: number;
  readonly amount?: Money;
  readonly startsAt?: string;
  readonly endsAt?: string;
  readonly keepUntil?: string;
  readonly confirmedByIds: readonly string[];
  readonly updatedAt: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type DocumentDraft = Omit<
  Document,
  | 'id'
  | 'number'
  | 'aboutName'
  | 'ownerName'
  | 'version'
  | 'confirmedByIds'
  | 'updatedAt'
  | 'status'
> & {
  /** Without it, a new one starts as `draft`. */
  readonly status?: DocumentStatus;
};
