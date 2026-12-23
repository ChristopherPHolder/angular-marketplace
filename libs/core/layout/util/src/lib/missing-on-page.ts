import { Slots, placementsIn } from '@marketplace/core/configuration/util';

/**
 * What a widget shares with others on its page: names of keys such as
 * `CHOSEN_VARIANT`. `npm run libraries` reads it from the code.
 */
export interface SharedOnPage {
  /** Without it, the widget is no use. */
  readonly needs?: readonly string[];
  /** It makes use of it when it is there. */
  readonly reads?: readonly string[];
  readonly shares?: readonly string[];
}

export interface Missing {
  readonly widget: string;
  readonly key: string;
  readonly isNeeded: boolean;
}

/** What widgets on a page would like to know, and no other widget there says. */
export function missingOnPage(
  slots: Slots,
  onPageOf: (widget: string) => SharedOnPage | undefined,
): readonly Missing[] {
  const widgets = [...new Set(placementsIn(slots).map(({ widget }) => widget))];
  const shared = new Set(
    widgets.flatMap((widget) => onPageOf(widget)?.shares ?? []),
  );
  return widgets.flatMap((widget) => {
    const { needs = [], reads = [] } = onPageOf(widget) ?? {};
    return [
      ...needs.map((key) => ({ widget, key, isNeeded: true })),
      ...reads.map((key) => ({ widget, key, isNeeded: false })),
    ].filter(({ key }) => !shared.has(key));
  });
}
