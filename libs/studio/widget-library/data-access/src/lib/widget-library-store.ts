import { Service, Signal, computed, inject, resource } from '@angular/core';
import { WidgetBlock } from '@marketplace/core/areas/util';
import {
  MarketConfiguration,
  WidgetPlacement,
} from '@marketplace/core/configuration/util';
import { WidgetSettings } from '@marketplace/core/widgets/util';
import {
  BuildingBlocks,
  StudioDraft,
} from '@marketplace/studio/markets/data-access';
import { groupBy } from '@marketplace/toolkit/collections';

/** One place where a market put a widget. */
export interface WidgetUse {
  /** As in the configuration. */
  readonly page: string;
  readonly slot: string;
  readonly section: number;
  readonly index: number;
  readonly placement: WidgetPlacement;
}

/** Everything that can stand on a page, and where the draft has it. */
@Service()
export class WidgetLibraryStore {
  private readonly blocks = inject(BuildingBlocks);
  private readonly draft = inject(StudioDraft);
  private readonly all = resource({ loader: () => this.blocks.all() });

  readonly error = this.all.error;
  /** For pages that buyers and sellers see. */
  readonly widgets = computed((): readonly WidgetBlock[] | undefined =>
    this.all.hasValue()
      ? this.all.value().widgets.filter(({ isForStaff }) => !isForStaff)
      : undefined,
  );
  /** Every place, by the name of the widget. */
  readonly uses = computed(() => {
    const uses = usesIn(this.draft.configuration()?.pages ?? {});
    return groupBy(uses, ({ placement }) => placement.widget);
  });

  find(name: string): WidgetBlock | undefined {
    return this.widgets()?.find((widget) => widget.name === name);
  }

  /** Nobody sees a widget whose module is off, wherever it stands. */
  isOn(widget: WidgetBlock): boolean {
    const modules = this.draft.configuration()?.modules;
    return modules?.includes(widget.module) ?? true;
  }

  /**
   * What can be chosen about it, or `null` when there is nothing. Call it where
   * `inject()` works.
   */
  settings(
    name: () => string | undefined,
  ): Signal<WidgetSettings | null | undefined> {
    const settings = resource({
      params: name,
      loader: async ({ params }) =>
        (await this.blocks.widgetSettings(params)) ?? null,
    });
    return computed(() => (settings.hasValue() ? settings.value() : undefined));
  }

  /** Changes how a widget looks in one place. */
  change(use: WidgetUse, placement: WidgetPlacement): void {
    const pages = this.draft.configuration()?.pages;
    const page = pages?.[use.page];
    const sections = page?.slots[use.slot];
    const section = sections?.[use.section];
    if (!pages || !page || !sections || !section) return;
    const widgets = section.widgets.with(use.index, placement);
    const slot = sections.with(use.section, { ...section, widgets });
    const slots = { ...page.slots, [use.slot]: slot };
    this.draft.edit({ pages: { ...pages, [use.page]: { ...page, slots } } });
  }

  reload(): void {
    this.all.reload();
  }
}

function usesIn(pages: MarketConfiguration['pages']): readonly WidgetUse[] {
  return Object.entries(pages).flatMap(([page, { slots }]) =>
    Object.entries(slots).flatMap(([slot, sections]) =>
      sections.flatMap(({ widgets }, section) =>
        widgets.map((placement, index) => ({
          page,
          slot,
          section,
          index,
          placement,
        })),
      ),
    ),
  );
}
