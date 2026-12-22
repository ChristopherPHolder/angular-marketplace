import { Service, inject } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ErrorReporter } from '@marketplace/core/errors/util';
import {
  LayoutKind,
  ListingTypeLoader,
  PageStarts,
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
  private readonly layouts = inject(LazyLayoutRegistry);
  private readonly widgets = inject(WidgetRegistry);
  private readonly errors = inject(ErrorReporter);
  private readonly listingTypes = inject(ListingTypeLoader);
  private readonly starts = inject(PageStarts);

  /** Never rejects: a page is better with something missing than not at all. */
  async open(page: string | undefined): Promise<void> {
    const { frame } = this.market.configuration();
    const configured = page && this.starts.arrangementOf(page);
    const loading = [this.load('frame', frame)];
    if (configured) {
      const { template, slots } = planPage(configured);
      const sections = Object.values(slots).flat();
      const placements = sections.flatMap(({ widgets }) => widgets);
      loading.push(
        this.load(this.kindOf(template), template.name),
        ...sections.map(({ arrangement }) =>
          this.load('arrangement', arrangement),
        ),
        this.widgets.preload(placements.map(({ widget }) => widget)),
        this.listingTypes.loadDrawn(),
      );
    }
    await Promise.all(loading);
  }

  private async load(kind: LayoutKind, name: string): Promise<void> {
    try {
      await this.layouts.load(kind, name);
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
