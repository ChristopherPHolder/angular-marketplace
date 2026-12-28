import {
  ApplicationRef,
  EnvironmentProviders,
  REQUEST,
  REQUEST_CONTEXT,
  inject,
  isDevMode,
  makeEnvironmentProviders,
} from '@angular/core';
import { SERVER_REQUEST_TRACKER } from '@push-based/ngstream-core';
import { ServerDeferBlocks } from '@push-based/ngstream-core/server';
import { provideSsrCache } from '@push-based/ngstream-ssr-cache/server';
import { PART_APPEARED } from '@marketplace/core/api/util';
import { KEPT_FOR } from '@marketplace/core/configuration/util';
import type { PageContext } from './own-address';

/**
 * The server's side of a page that is sent in parts, see `rendering.ts`. Means
 * nothing for a page that is drawn whole.
 */
export function providePageParts(): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: PART_APPEARED, useFactory: drawingAtOnce },
    // One part in a hundred is drawn although it was kept, and compared: a
    // name that says too little shows one visitor what was drawn for another,
    // and nothing else would tell. While developing every part is, so none is
    // reused. In memory, 500 of them, and gone with the process.
    provideSsrCache({ checkRate: isDevMode() ? 1 : 0.01 }),
    { provide: KEPT_FOR, useFactory: keptForAnybody },
  ]);
}

/**
 * Draws the parts that arrive later as soon as they are there. The package
 * that sends them draws them when the page waits for nothing any more, which
 * here is after everything the page loads itself: a widget would only then
 * start to ask for its data.
 */
function drawingAtOnce(): () => void {
  if (!inject(SERVER_REQUEST_TRACKER, { optional: true })) {
    return () => undefined;
  }
  const blocks = new ServerDeferBlocks(inject(ApplicationRef));
  let isAsked = false;
  return () => {
    if (isAsked) return;
    isAsked = true;
    // After the check that is creating them, which may not be interrupted.
    queueMicrotask(() => {
      isAsked = false;
      // The package goes over the same parts later: it leaves out those that
      // are there, and what goes wrong with the others is said then.
      void blocks.render().catch(() => undefined);
    });
  };
}

/**
 * The cookies that make a page somebody's own: who is signed in, and the
 * number that puts a visitor into the groups of a test. A page for either is
 * drawn anew, every part of it.
 */
const SOMEBODYS = /(?:^|;\s*)(?:session|visitor)=/;

/** What `KeptParts` names a part by, besides what the part and its market say. */
function keptForAnybody(): string | false {
  const context = inject(REQUEST_CONTEXT) as PageContext | null;
  const cookies = inject(REQUEST, { optional: true })?.headers.get('cookie');
  if (!context?.rendering.cache || SOMEBODYS.test(cookies ?? '')) return false;
  // With a chosen market the links have no market in them.
  return context.market ?? '';
}
