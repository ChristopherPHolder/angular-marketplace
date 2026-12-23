import { computed, inject } from '@angular/core';
import {
  BuildingBlocks,
  LayoutBlock,
  StudioDraft,
} from '@marketplace/studio/markets/data-access';
import { WidgetLibraryStore } from '@marketplace/studio/widget-library/data-access';
import { LayoutsStore } from './layouts-store';

/**
 * What there is to arrange a page with, for a `studio-arrangement-editor`. Call
 * it where `inject()` works.
 */
export function arrangementParts() {
  const blocks = inject(BuildingBlocks);
  const layouts = inject(LayoutsStore);
  const library = inject(WidgetLibraryStore);
  const draft = inject(StudioDraft);
  return {
    arrangements: computed((): readonly LayoutBlock[] =>
      layouts.arrangements(),
    ),
    widgets: computed(() =>
      (library.widgets() ?? []).map((widget) => ({
        ...widget,
        isOff: !library.isOn(widget),
        uses: library.uses().get(widget.name)?.length,
      })),
    ),
    audiences: computed(() =>
      (draft.configuration()?.audiences ?? []).map(({ name, label }) => ({
        name,
        label,
      })),
    ),
    listingTypes: computed(() =>
      Object.entries(draft.configuration()?.catalog ?? {}).map(
        ([name, { label }]) => ({ name, label }),
      ),
    ),
    optionsOf: (arrangement: string) =>
      blocks.layoutOptions('arrangement', arrangement),
    settingsOf: (widget: string) => blocks.widgetSettings(widget),
  };
}
