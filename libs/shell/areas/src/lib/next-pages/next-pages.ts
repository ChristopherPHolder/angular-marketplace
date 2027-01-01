import {
  EnvironmentInjector,
  InjectionToken,
  Service,
  inject,
  runInInjectionContext,
} from '@angular/core';
import { Route, Routes } from '@angular/router';
import { MarketStore } from '@marketplace/core/configuration/util';
import {
  PageLayoutResolver,
  PageLoader,
} from '@marketplace/core/layout/data-access';
import { LoadAhead } from '@marketplace/core/kinds/feature';
import { Area } from '../mount-area';

export const AREAS = new InjectionToken<readonly Area[]>('Areas');

/** The page at the address of a market itself. */
const LANDING = ['discovery', 'landing'];

/**
 * Downloads the code of a page before somebody opens it, so that opening it only
 * takes as long as drawing it. What it is about waits until somebody means it.
 */
@Service({ autoProvided: false })
export class NextPages {
  private readonly areas = inject(AREAS);
  private readonly loader = inject(PageLoader);
  private readonly market = inject(MarketStore);
  private readonly injector = inject(EnvironmentInjector);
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

  /**
   * The page that opens right now, by its address inside the market. The router
   * asks for its routes, then for what they need, and then for what draws it.
   * Here they come next to each other, and the router finds them there.
   */
  async open(segments: readonly string[]): Promise<void> {
    const route = await this.find(segments.length ? segments : LANDING);
    if (route) await this.load(route).catch(() => undefined);
  }

  /**
   * Before anybody showed an interest, where the market wants that. Asks once
   * for each page. Never rejects: whoever goes there hears about it.
   */
  async prepare(address: string): Promise<void> {
    if (this.market.configuration().rendering?.ahead === 'nothing') return;
    const route = await this.find(this.segmentsOf(address) ?? []);
    if (route) await this.load(route).catch(() => undefined);
  }

  /** Somebody is about to open it, so what it shows first is on its way too. */
  async expect(address: string): Promise<void> {
    const route = await this.find(this.segmentsOf(address) ?? []);
    if (!route) return;
    const ahead: LoadAhead | undefined = route.data?.['ahead'];
    const [path, query = ''] = address.replace(/#.*/, '').split('?');
    if (ahead) {
      runInInjectionContext(this.injector, () =>
        ahead({
          id: decodeURIComponent(path.split('/').at(-1) ?? ''),
          params: Object.fromEntries(new URLSearchParams(query)),
        }),
      );
    }
    await this.load(route).catch(() => undefined);
  }

  private async find(segments: readonly string[]): Promise<Route | undefined> {
    const [area, domain, ...rest] = segments;
    try {
      const domains = await this.areas
        .find(({ path }) => path === area)
        ?.load();
      const routes = await domains
        ?.find(({ path }) => path === domain)
        ?.loadChildren?.();
      return findPage((routes ?? []) as Routes, rest);
    } catch {
      return undefined;
    }
  }

  private async load(route: Route): Promise<void> {
    const layout = route.resolve?.['page'] as PageLayoutResolver | undefined;
    if (!layout) return;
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
