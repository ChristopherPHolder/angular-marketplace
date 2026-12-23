import { Signal, computed, resource } from '@angular/core';
import { WidgetSettings } from '@marketplace/core/widgets/util';
import { ArrangementParts } from './arrangement-parts';

/**
 * What can be chosen about a widget: `null` when that is nothing, and nothing
 * yet while it loads. Call it where `inject()` works.
 */
export function settingsOf(
  widget: () => string | undefined,
  parts: () => ArrangementParts,
): Signal<WidgetSettings | null | undefined> {
  const settings = resource({
    params: () => {
      const name = widget();
      return name === undefined ? undefined : { name, parts: parts() };
    },
    // Nothing to choose is an answer too.
    loader: async ({ params }) =>
      (await params.parts.settingsOf(params.name)) ?? null,
  });
  return computed(() => (settings.hasValue() ? settings.value() : undefined));
}
