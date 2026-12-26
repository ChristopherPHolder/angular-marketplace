import { Navigation, UrlTree } from '@angular/router';

/**
 * Whether somebody goes from one page to another. The first page of a visit
 * doesn't count, and neither do filters, tabs and parts of the same page.
 */
export function changesPage(navigation: Navigation | null): boolean {
  const last = navigation?.previousNavigation?.finalUrl;
  return last !== undefined && pathOf(last) !== pathOf(navigation?.finalUrl);
}

function pathOf(url: UrlTree | undefined): string | undefined {
  return url?.toString().replace(/[?#].*/, '');
}
