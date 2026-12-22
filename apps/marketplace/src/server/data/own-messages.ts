import { randomUUID } from 'node:crypto';
import { Body } from '@marketplace/server/http';
import { Visitor } from '@marketplace/server/session';

const LONGEST = 5000;

/**
 * Keeps what was said before, and signs what is new. Somebody who answers in a
 * conversation sends all of its messages, and could change the others.
 */
export function withOwnMessages(
  draft: Body,
  { user }: Visitor,
  before?: Body,
): Body {
  const sent = listOf(draft['messages']);
  if (!sent.length) return draft;
  const kept = listOf(before?.['messages']);
  const known = new Set(kept.map(({ id }) => id));
  const added = sent
    .filter(({ id, text }) => !known.has(id) && typeof text === 'string')
    .map(({ text }) => ({
      id: randomUUID(),
      authorId: user?.id,
      authorName: user?.name,
      text: String(text).slice(0, LONGEST),
      sentAt: new Date().toISOString(),
    }));
  return { ...draft, messages: [...kept, ...added] };
}

function listOf(value: unknown): readonly Body[] {
  return Array.isArray(value) ? value : [];
}
