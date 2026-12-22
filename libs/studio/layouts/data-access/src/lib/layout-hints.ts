import {
  OF_THE_LISTING,
  Slots,
  WidgetPlacement,
} from '@marketplace/core/configuration/util';

export interface LayoutHint {
  /** In English. `{widget}` and `{place}` are filled in when it is shown. */
  readonly text: string;
  readonly slot: string;
  readonly section: number;
  /** Missing when it is about the whole group. */
  readonly index?: number;
  readonly widget?: string;
}

/** What somebody has to know to find something odd. */
export interface HintSources {
  /** The places the template has. */
  readonly places: readonly string[];
  isKnown(widget: string): boolean;
  isOn(widget: string): boolean;
}

/**
 * What people won't see, or see twice, though somebody put it there. Nothing of
 * it breaks a page, so it is only said and never forbidden.
 */
export function layoutHints(
  slots: Slots,
  { places, isKnown, isOn }: HintSources,
): readonly LayoutHint[] {
  const seen = new Set<string>();
  return Object.entries(slots).flatMap(([slot, sections]) =>
    sections.flatMap(({ arrange, widgets }, section): LayoutHint[] => {
      if (!places.includes(slot)) {
        return [
          { text: 'The template has no place called {place}', slot, section },
        ];
      }
      if (!widgets.length && arrange !== OF_THE_LISTING) {
        return [{ text: 'A group in {place} is empty', slot, section }];
      }
      return widgets.flatMap((placement, index) => {
        const { widget } = placement;
        const text = !isKnown(widget)
          ? '{widget} doesn’t exist any more'
          : !isOn(widget)
            ? '{widget} is hidden, because its module is off'
            : isSeen(placement)
              ? '{widget} is on the page twice, and looks the same'
              : undefined;
        return text ? [{ text, slot, section, index, widget }] : [];
      });
    }),
  );

  /** One for phones and one for large screens are never seen together. */
  function isSeen({ widget, design, options, only }: WidgetPlacement) {
    const key = JSON.stringify([widget, design, options, only]);
    const isAgain = seen.has(key);
    seen.add(key);
    return isAgain;
  }
}
