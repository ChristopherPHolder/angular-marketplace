import { Service, inject } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ErrorReporter } from '@marketplace/core/errors/util';
import {
  Conditions,
  LayoutKind,
  ListingTypeLoader,
  PageStart,
  PageStarts,
  SectionLoader,
  TemplateName,
  planPage,
} from '@marketplace/core/layout/util';
import { LazyLayoutRegistry } from '../registry/lazy-layout-registry';

/**
 * Loads all code a page needs before it opens, so it is drawn in one go. That
 * is also what lets the browser take over exactly what the server drew.
 */
@Service()
export class PageLoader {
  private readonly market = inject(MarketStore);
  private readonly layouts = inject(LazyLayoutRegistry);
  private readonly sections = inject(SectionLoader);
  private readonly conditions = inject(Conditions);
  private readonly errors = inject(ErrorReporter);
  private readonly listingTypes = inject(ListingTypeLoader);
  private readonly starts = inject(PageStarts);
  /** Pages somebody may open next. */
  private readonly prepared = new Set<string>();

  /**
   * Never rejects: a page is better with something missing than not at all.
   *
   * @param startWith how it is arranged until the market arranges it
   */
  async open(page: string | undefined, startWith?: PageStart): Promise<void> {
    if (page && startWith) this.starts.add(page, startWith);
    const { frame } = this.market.configuration();
    const configured = page && this.starts.arrangementOf(page);
    const loading = [this.load('frame', frame)];
    if (configured) {
      // What isn't for this person, or not now, is loaded once it is.
      const type = this.listingTypes.drawn();
      const { template, slots } = planPage(configured, {}, (when) =>
        this.conditions.hold(when, type),
      );
      loading.push(
        this.load(this.kindOf(template), template.name),
        this.sections.load(Object.values(slots).flat()),
        this.listingTypes.loadDrawn(),
      );
    }
    await Promise.all(loading);
  }

  /** The same for a page many links lead to: once for each market. */
  async prepare(page: string, startWith?: PageStart): Promise<void> {
    const name = `${this.market.configuration().market}/${page}`;
    if (this.prepared.has(name)) return;
    this.prepared.add(name);
    await this.open(page, startWith);
  }

  private async load(kind: LayoutKind, name: string): Promise<void> {
    if (!name) return;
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
