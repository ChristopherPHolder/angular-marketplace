import { HttpError } from './http-error';

export type Body = Readonly<Record<string, unknown>>;

/** How deep and how long something sent to us may be. */
const LIMITS = { depth: 6, entries: 100, text: 10_000 };

/** An object with nothing unreasonable in it. What it means is up to the source. */
export function readBody(body: unknown): Body {
  if (!isObject(body)) throw new HttpError(400, "We can't read that");
  check(body, 0);
  return body;
}

export function readText(body: Body, name: string, max = 200): string {
  const value = body[name];
  if (typeof value !== 'string' || !value.trim() || value.length > max) {
    throw new HttpError(400, `${name} is missing or too long`);
  }
  return value;
}

/** One value of a query, never a list. */
export function queryText(value: unknown, max = 200): string {
  return typeof value === 'string' ? value.slice(0, max) : '';
}

function check(value: unknown, depth: number): void {
  if (typeof value === 'string' && value.length > LIMITS.text) refuse();
  if (typeof value !== 'object' || value === null) return;
  const entries = Object.entries(value);
  if (depth >= LIMITS.depth || entries.length > LIMITS.entries) refuse();
  for (const [name, one] of entries) {
    // Would change every object once somebody merges it.
    if (['__proto__', 'constructor', 'prototype'].includes(name)) refuse();
    check(one, depth + 1);
  }
}

function refuse(): never {
  throw new HttpError(422, 'That is too much at once');
}

function isObject(value: unknown): value is Body {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
