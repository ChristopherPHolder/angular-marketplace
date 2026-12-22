import { isPlatformBrowser } from '@angular/common';
import {
  DOCUMENT,
  PLATFORM_ID,
  REQUEST,
  TransferState,
  inject,
  makeStateKey,
} from '@angular/core';
import { randomId } from '@marketplace/toolkit/ids';

const COOKIE = 'visitor';
const YEAR = 60 * 60 * 24 * 365;
const SENT_BY_SERVER = makeStateKey<string>('visitor');

/**
 * A random number for this browser that says nothing about the person. In a cookie,
 * because the server has to pick the same variants before the page is sent.
 */
export function findVisitorId(): string {
  const transferState = inject(TransferState);
  const document = inject(DOCUMENT);
  if (!isPlatformBrowser(inject(PLATFORM_ID))) {
    const cookies = inject(REQUEST, { optional: true })?.headers.get('cookie');
    const id = readId(cookies) ?? randomId();
    transferState.set(SENT_BY_SERVER, id);
    return id;
  }
  // First what the server used, or the page would change while it starts.
  const id =
    transferState.get(SENT_BY_SERVER, undefined) ??
    readId(document.cookie) ??
    randomId();
  document.cookie = `${COOKIE}=${id}; path=/; max-age=${YEAR}; samesite=lax`;
  return id;
}

function readId(cookies: string | null | undefined): string | undefined {
  return cookies?.match(/(?:^|;\s*)visitor=([\w-]{1,64})(?:;|$)/)?.[1];
}
