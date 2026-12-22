import { Service, inject } from '@angular/core';
import {
  MarketStore,
  Screen,
  forScreen,
} from '@marketplace/core/configuration/util';
import { ErrorReporter } from '@marketplace/core/errors/util';
import {
  LayoutKind,
  ScreenSize,
  TemplateName,
  planPage,
} from '@marketplace/core/layout/util';
import { WidgetRegistry } from '@marketplace/core/widgets/util';
import { LazyLayoutRegistry } from '../registry/lazy-layout-registry';

/**
 * Loads all code a page needs before it opens, so it is drawn in one go. That
 * is also what lets the browser take over exactly what the server drew.
 */
@Service()
export class PageLoader {
  private readonly market = inject(MarketStore);
  private readonly size = inject(ScreenSize);
  private readonly layouts = inject(LazyLayoutRegistry);
  private readonly widgets = inject(WidgetRegistry);
  private readonly errors = inject(ErrorReporter);
  private page: string | undefined;

  /** Never rejects: a page is better with something missing than not at all. */
  async open(page: string | undefined): Promise<void> {
    if (page) this.page = page;
    let screen: Screen;
    do {
      screen = this.size.screen();
      await this.load(page, screen);
    } while (screen !== this.size.screen());
  }

  /** Loads the other version first and then switches, so nothing disappears. */
  async switchTo(screen: Screen, isStillWanted: () => boolean): Promise<void> {
    let page: string | undefined;
    do {
      page = this.page;
      await this.load(page, screen);
    } while (page !== this.page);
    if (isStillWanted()) this.size.use(screen);
  }

  private async load(page: string | undefined, screen: Screen): Promise<void> {
    const { frame, pages } = this.market.configuration();
    const configured = page && pages[page];
    const loading = [
      this.loadLayout('frame', forScreen(frame, screen), screen),
    ];
    if (configured) {
      const { template, slots } = planPage(configured, screen);
      const sections = Object.values(slots).flat();
      const placements = sections.flatMap(({ widgets }) => widgets);
      loading.push(
        this.loadLayout(this.kindOf(template), template.name, screen),
        ...sections.map(({ arrangement }) =>
          this.loadLayout('arrangement', arrangement, screen),
        ),
        this.widgets.preload(placements.map(({ widget }) => widget)),
      );
    }
    await Promise.all(loading);
  }

  private async loadLayout(
    kind: LayoutKind,
    name: string,
    screen: Screen,
  ): Promise<void> {
    try {
      await this.layouts.load(kind, name, screen);
    } catch (error) {
      this.errors.report(error, `layout ${kind}/${name}`);
    }
  }

  private kindOf({ kinds, name }: TemplateName): LayoutKind {
    return (
      kinds.find((kind) => this.layouts.exists(kind, name)) ??
      kinds[0] ??
      'landing'
    );
  }
}
