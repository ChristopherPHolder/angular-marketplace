import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { PageLoader } from './page-loader';

/**
 * Loads what a page needs before it opens. Name it `page` on the route, because
 * that is where `core/interactions` reads which page is open:
 * `resolve: { page: pageLayout('listing-details') }`
 */
export function pageLayout(page: string): ResolveFn<string> {
  return async () => {
    await inject(PageLoader).open(page);
    return page;
  };
}

/** Loads the market's frame. Goes on the route of the component that draws it. */
export const frameLayout: ResolveFn<void> = () =>
  inject(PageLoader).open(undefined);
