import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { PageStart } from '@marketplace/core/layout/util';
import { PageLoader } from './page-loader';

/** On the route of a page. The studio reads from it how the page starts. */
export type PageLayoutResolver = ResolveFn<string> & {
  readonly page: string;
  readonly startWith?: PageStart;
};

/**
 * Loads what a page needs before it opens. Name it `page` on the route, because
 * that is where `core/interactions` reads which page is open:
 * `resolve: { page: pageLayout('listing-details') }`
 *
 * @param startWith how the page is arranged until a market arranges it, for a
 *   page that is made of widgets. Without it, a page starts with what its own
 *   code brings.
 * @param loadComponent what draws the page. The router asks for it once the rest
 *   is there, so it starts here, next to the rest.
 */
export function pageLayout(
  page: string,
  startWith?: PageStart,
  loadComponent?: () => Promise<unknown>,
): PageLayoutResolver {
  const resolve: ResolveFn<string> = async () => {
    // The router asks again, and is the one to say when it fails.
    loadComponent?.().catch(() => undefined);
    await inject(PageLoader).open(page, startWith);
    return page;
  };
  return Object.assign(resolve, { page, startWith });
}

/** Loads the market's frame. Goes on the route of the component that draws it. */
export const frameLayout: ResolveFn<void> = () =>
  inject(PageLoader).open(undefined);
