import type { Document } from './document';
import type { DocumentStatus } from './document-options';

/** What to call one, in a list or a page title. */
export function documentTitle(document: Document): string {
  return document.title;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<DocumentStatus, readonly DocumentStatus[]>> = {
  draft: ['review', 'final'],
  review: ['final', 'draft'],
  final: ['expired', 'archived'],
  expired: ['final', 'archived'],
  archived: ['deleted'],
  deleted: [],
};

const OPEN: readonly DocumentStatus[] = ['draft', 'review', 'expired'];

export function nextDocumentStatuses({
  status,
}: Pick<Document, 'status'>): readonly DocumentStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canDocumentBecome(
  { status }: Pick<Document, 'status'>,
  next: DocumentStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isDocumentOpen({ status }: Pick<Document, 'status'>): boolean {
  return OPEN.includes(status);
}

const DAY = 86_400_000;

/** In force, but not for long. */
export function documentEndsSoon(
  { status, endsAt }: Pick<Document, 'status' | 'endsAt'>,
  now = new Date(),
  days = 60,
): boolean {
  if (status !== 'final' || !endsAt) return false;
  const left = Date.parse(endsAt) - now.getTime();
  return left >= 0 && left <= days * DAY;
}

/** Whether this person said that they read it. */
export function isDocumentConfirmedBy(
  { confirmedByIds }: Pick<Document, 'confirmedByIds'>,
  userId: string,
): boolean {
  return confirmedByIds.includes(userId);
}

/** What may be shown to people who have nothing to do with us. */
const PUBLIC_KINDS: readonly Document['kind'][] = ['report', 'certificate'];

/** Who wants to read something: nothing at all about them is a visitor without an account. */
export interface DocumentReader {
  readonly userId?: string;
  /** They work for the company, not only buy from it. */
  readonly worksHere?: boolean;
}

/**
 * Whether it was shared with them. Outside of the company only what is final
 * counts, and only reports and certificates, whatever else it says.
 */
export function mayReadDocument(
  {
    kind,
    status,
    visibility = 'certain',
    ownerId,
    readerIds = [],
  }: Pick<Document, 'kind' | 'status' | 'visibility' | 'ownerId' | 'readerIds'>,
  { userId, worksHere = false }: DocumentReader = {},
): boolean {
  if (userId && (ownerId === userId || readerIds.includes(userId))) return true;
  if (status !== 'final' || visibility === 'certain') return false;
  if (worksHere) return true;
  if (visibility === 'company' || !PUBLIC_KINDS.includes(kind)) return false;
  return visibility === 'everyone' || Boolean(userId);
}

/** Only when it no longer has to be kept. */
export function mayDocumentBeDeleted(
  { status, keepUntil }: Pick<Document, 'status' | 'keepUntil'>,
  now = new Date(),
): boolean {
  return (
    status === 'archived' &&
    (!keepUntil || Date.parse(keepUntil) <= now.getTime())
  );
}

/** Why it can't be like this. */
export function documentProblem(
  after: Document,
  before?: Document,
  now = new Date(),
): string | undefined {
  const {
    kind,
    status,
    visibility = 'certain',
    text,
    fileName,
    startsAt,
    endsAt,
  } = after;
  if (startsAt && endsAt && Date.parse(endsAt) < Date.parse(startsAt))
    return 'It can’t end before it starts';
  if (status === 'final' && !text && !fileName)
    return 'There is nothing in it yet';
  if (
    ['everyone', 'signed-in'].includes(visibility) &&
    !PUBLIC_KINDS.includes(kind)
  ) {
    return 'Only reports and certificates can be seen outside the company';
  }
  if (
    status === 'deleted' &&
    before &&
    before.status !== 'deleted' &&
    !mayDocumentBeDeleted(before, now)
  ) {
    return 'This has to be kept for longer';
  }
  return undefined;
}
