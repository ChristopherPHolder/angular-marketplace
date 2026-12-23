import { Injector, Service, inject, signal } from '@angular/core';
import { WidgetPlacement } from '@marketplace/core/configuration/util';
import { ErrorReporter } from '@marketplace/core/errors/util';
import { WidgetRegistry } from '@marketplace/core/widgets/util';
import { LayoutRegistry } from './layout-registry';
import { SectionPlan, hasContent } from './page-plan';

/** Loads the code of sections, with those inside of them. */
@Service()
export class SectionLoader {
  private readonly layouts = inject(LayoutRegistry);
  private readonly widgets = inject(WidgetRegistry);
  private readonly injector = inject(Injector);

  /** Also what doesn't exist or failed: a page doesn't wait for it any longer. */
  private readonly settled = signal<ReadonlySet<string>>(new Set());

  /** Whether all of it can be drawn at once. */
  isReady(sections: readonly SectionPlan[]): boolean {
    return this.missing(sections).length === 0;
  }

  /** Never rejects: a page is better with something missing than not at all. */
  async load(sections: readonly SectionPlan[]): Promise<void> {
    // What stands in for a widget is only known to be needed once that failed.
    for (
      let missing = this.missing(sections);
      missing.length;
      missing = this.missing(sections)
    ) {
      const [layouts, widgets] = [true, false].map((isLayout) =>
        missing
          .filter((code) => code.startsWith(ARRANGEMENT) === isLayout)
          .map((code) => code.replace(ARRANGEMENT, '')),
      );
      await Promise.all([
        this.widgets.preload(widgets),
        ...layouts.map((name) => this.loadArrangement(name)),
      ]);
      this.settled.update((settled) => new Set([...settled, ...missing]));
    }
  }

  /** What of it is there to be drawn. The rest joins once it is loaded. */
  drawable(section: SectionPlan): SectionPlan {
    return {
      ...section,
      widgets: section.widgets.filter(({ placement }) =>
        this.isDrawable(placement),
      ),
      sections: section.sections
        .map((inside) => this.drawable(inside))
        .filter(hasContent),
    };
  }

  private isDrawable({ widget, fallback }: WidgetPlacement): boolean {
    if (this.widgets.find(widget)) return true;
    // Not yet: the widget itself could still come.
    if (!this.settled().has(widget)) return false;
    return fallback !== undefined && this.isDrawable(fallback);
  }

  private missing(sections: readonly SectionPlan[]): readonly string[] {
    const settled = this.settled();
    return sections.flatMap((section) => [
      ...(this.layouts.find('arrangement', section.arrangement) ||
      settled.has(ARRANGEMENT + section.arrangement)
        ? []
        : [ARRANGEMENT + section.arrangement]),
      ...section.widgets.flatMap(({ placement }) => this.missingFor(placement)),
      ...this.missing(section.sections),
    ]);
  }

  private missingFor(placement: WidgetPlacement): readonly string[] {
    if (this.widgets.find(placement.widget)) return [];
    if (!this.settled().has(placement.widget)) return [placement.widget];
    return placement.fallback ? this.missingFor(placement.fallback) : [];
  }

  private async loadArrangement(name: string): Promise<void> {
    try {
      await this.layouts.load('arrangement', name);
    } catch (error) {
      // Only asked for now: most pages have no use for it.
      this.injector
        .get(ErrorReporter)
        .report(error, `layout arrangement/${name}`);
    }
  }
}

/** In front of arrangements, whose names could be those of widgets. */
const ARRANGEMENT = 'arrangement/';
