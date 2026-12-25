import { InjectionToken, Service, inject } from '@angular/core';
import { Route, Routes } from '@angular/router';
import { MarketStore } from '@marketplace/core/configuration/util';
import {
  PageLayoutResolver,
  PageLoader,
} from '@marketplace/core/layout/data-access';
import { Area } from '../mount-area';

export const AREAS = new InjectionToken<readonly Area[]>('Areas');

/** The page at the address of a market itself. */
const LANDING = ['discovery', 'landing'];

/**
 * Downloads the code of a page before somebody opens it, so that opening it only
 * takes as long as drawing it. What it is about still waits for them.
 */
@Service({ autoProvided: false })
export class NextPages {
  private readonly areas = inject(AREAS);
  private readonly loader = inject(PageLoader);
  private readonly market = inject(MarketStore);
  private readonly ready = new Map<string, Promise<void>>();

  /**
   * What tells pages apart by their address alone, such as `listing/details` and
   * whether an id follows. Undefined for what is not in this market.
   */
  kindOf(address: string): string | undefined {
    const segments = this.segmentsOf(address);
    if (!segments) return undefined;
    const [area, domain, ...rest] = segments;
    return this.areas.some((one) => one.path === area)
      ? [area, domain, rest.length].join('/')
      : undefined;
  }

  /** Asks once for each page. Never rejects: whoever goes there hears about it. */
  prepare(address: string): Promise<void> {
    const segments = this.segmentsOf(address);
    if (!segments) return Promise.resolve();
    return this.load(segments).catch(() => undefined);
  }

  private async load([area, domain, ...rest]: string[]): Promise<void> {
    const domains = await this.areas.find(({ path }) => path === area)?.load();
    const routes = await domains
      ?.find(({ path }) => path === domain)
      ?.loadChildren?.();
    const route = findPage((routes ?? []) as Routes, rest);
    const layout = route?.resolve?.['page'] as PageLayoutResolver | undefined;
    if (!route || !layout) return;
    const { market } = this.market.configuration();
    const name = `${market}/${layout.page}`;
    const isLoading =
      this.ready.get(name) ??
      Promise.all([
        route.loadComponent?.(),
        this.loader.open(layout.page, layout.startWith),
      ]).then(() => undefined);
    this.ready.set(name, isLoading);
    // Without a connection now, there may be one later.
    isLoading.catch(() => this.ready.delete(name));
    await isLoading;
  }

  private segmentsOf(address: string): string[] | undefined {
    const [, market, ...segments] = address.replace(/[?#].*/, '').split('/');
    if (market !== this.market.configuration().market) return undefined;
    return segments.length ? segments : LANDING;
  }
}

/** Groups are only there for a guard, and have no address of their own. */
function findPage(
  routes: Routes,
  segments: readonly string[],
): Route | undefined {
  for (const route of routes) {
    const found = route.children
      ? findPage(route.children, segments)
      : fits(route, segments) && route;
    if (found) return found;
  }
  return undefined;
}

function fits({ path = '' }: Route, segments: readonly string[]): boolean {
  const parts = path.split('/').filter(Boolean);
  return (
    parts.length === segments.length &&
    parts.every((part, at) => part.startsWith(':') || part === segments[at])
  );
}
