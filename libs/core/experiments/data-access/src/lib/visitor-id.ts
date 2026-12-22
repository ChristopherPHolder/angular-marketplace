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
const IS_FOR_ANYBODY = makeStateKey<boolean>('visitor-unknown');

/**
 * A random number for this browser that says nothing about the person. In a cookie,
 * because the server has to pick the same variants before the page is sent.
 *
 * Nothing on the first page: proxies give the same one to every new visitor, so
 * it can't hold a number and shows the normal version of everything.
 */
export function findVisitorId(): string | undefined {
  const transferState = inject(TransferState);
  const document = inject(DOCUMENT);
  if (!isPlatformBrowser(inject(PLATFORM_ID))) {
    const id = readId(
      inject(REQUEST, { optional: true })?.headers.get('cookie'),
    );
    transferState.set(IS_FOR_ANYBODY, id === undefined);
    return id;
  }
  const known = readId(document.cookie);
  const id = known ?? randomId();
  // Again on every visit, so that it lasts a year from the latest one.
  document.cookie = `${COOKIE}=${id}; path=/; max-age=${YEAR}; samesite=lax`;
  // Another tab may have written the cookie since the server drew this page.
  return transferState.get(IS_FOR_ANYBODY, false) ? undefined : known;
}

function readId(cookies: string | null | undefined): string | undefined {
  return cookies?.match(/(?:^|;\s*)visitor=([\w-]{1,64})(?:;|$)/)?.[1];
}
