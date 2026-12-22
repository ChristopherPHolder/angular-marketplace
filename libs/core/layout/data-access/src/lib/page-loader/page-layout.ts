import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { PageStart, PageStarts } from '@marketplace/core/layout/util';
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
 */
export function pageLayout(
  page: string,
  startWith?: PageStart,
): PageLayoutResolver {
  const resolve: ResolveFn<string> = async () => {
    const loader = inject(PageLoader);
    if (startWith) inject(PageStarts).add(page, startWith);
    await loader.open(page);
    return page;
  };
  return Object.assign(resolve, { page, startWith });
}

/** Loads the market's frame. Goes on the route of the component that draws it. */
export const frameLayout: ResolveFn<void> = () =>
  inject(PageLoader).open(undefined);
