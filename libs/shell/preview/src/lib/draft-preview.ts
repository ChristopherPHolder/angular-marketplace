import {
  DestroyRef,
  EnvironmentInjector,
  Service,
  inject,
  runInInjectionContext,
} from '@angular/core';
import { ActivatedRouteSnapshot, NavigationEnd, Router } from '@angular/router';
import { ApiClient } from '@marketplace/core/api/util';
import {
  MarketConfiguration,
  MarketStore,
  Options,
} from '@marketplace/core/configuration/util';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { Conditions, Viewer } from '@marketplace/core/layout/util';
import { Notifications } from '@marketplace/core/notifications/util';
import {
  PreviewOpened,
  ShowDraft,
  isPreviewMessage,
} from '@marketplace/core/preview/util';
import { keepSame } from '@marketplace/toolkit/collections';
import { filter } from 'rxjs';

/**
 * Lays a draft over the market. In the studio's frame the studio says what
 * changed, again and again. In a window of its own it is the saved draft, which
 * the server only gives to somebody who works in the studio.
 */
@Service()
export class DraftPreview {
  private readonly router = inject(Router);
  private readonly market = inject(MarketStore);
  private readonly api = inject(ApiClient);
  private readonly conditions = inject(Conditions);
  private readonly notifications = inject(Notifications);
  private readonly injector = inject(EnvironmentInjector);
  private readonly destroyed = inject(DestroyRef);
  private published?: MarketConfiguration;
  private changes: Options = {};

  start(): void {
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe(() => this.opened());
    if (this.router.navigated) this.opened();
    if (window.parent === window) return;
    const listen = (event: MessageEvent<unknown>) => {
      if (event.source !== window.parent) return;
      if (!isPreviewMessage<ShowDraft>(event, 'studio:show')) return;
      const { changes, viewer } = event.data as ShowDraft;
      void this.show(changes, viewer);
    };
    window.addEventListener('message', listen);
    this.destroyed.onDestroy(() =>
      window.removeEventListener('message', listen),
    );
  }

  /** The market is loaded once its first page is open. */
  private opened(): void {
    const isFirst = !this.published;
    this.published ??= this.market.configuration();
    if (window.parent === window) {
      if (isFirst) void this.showSaved();
      return;
    }
    const message: PreviewOpened = {
      type: 'studio:opened',
      page: this.page(),
    };
    window.parent.postMessage(message, location.origin);
  }

  private async showSaved(): Promise<void> {
    const { market } = this.market.configuration();
    try {
      const draft = await this.api.get<{ changes: Options }>(
        `markets/${market}/draft`,
      );
      await this.show(draft.changes);
      this.notifications.push({
        topic: 'studio.preview',
        text: 'This is a draft. Nobody else sees it yet.',
      });
    } catch {
      this.notifications.push({
        topic: 'studio.preview',
        text: 'Only people who work on this market can see its draft.',
        tone: 'warning',
      });
    }
  }

  private async show(changes: Options, viewer: Viewer = {}): Promise<void> {
    this.conditions.lookAs(viewer);
    this.changes = changes;
    if (!this.published) return;
    // Words of the language somebody reads stay below the market's own.
    const texts = {
      ...this.published.texts,
      ...(changes['texts'] as MarketConfiguration['texts'] | undefined),
    };
    const { market } = this.published;
    // Everything a message brings is new. Only what is different is drawn again.
    const configuration = keepSame(this.market.configuration(), {
      ...this.published,
      ...changes,
      texts,
      market,
    });
    this.market.use(configuration);
    await this.loadLayouts();
    // Draws again with what wasn't loaded the first time.
    if (this.changes === changes) this.market.use({ ...configuration });
  }

  /** The page may have a frame, a template or widgets now that nobody needed before. */
  private async loadLayouts(): Promise<void> {
    const { snapshot } = this.router.routerState;
    await runInInjectionContext(this.injector, () =>
      pageLayout(this.page())(snapshot.root, snapshot),
    );
  }

  private page(): string {
    return pageOf(this.router.routerState.snapshot.root) ?? '';
  }
}

/** The innermost route that says which page it is. */
function pageOf(route: ActivatedRouteSnapshot): string | undefined {
  const page: unknown = route.data['page'];
  return (
    (route.firstChild && pageOf(route.firstChild)) ??
    (typeof page === 'string' ? page : undefined)
  );
}
