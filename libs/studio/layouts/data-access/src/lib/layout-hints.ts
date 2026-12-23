import {
  OF_THE_LISTING,
  Section,
  Slots,
  WidgetPlacement,
} from '@marketplace/core/configuration/util';
import { whyNobody } from '@marketplace/core/layout/util';

export interface LayoutHint {
  /** In English. `{widget}` and `{place}` are filled in when it is shown. */
  readonly text: string;
  readonly slot: string;
  /** The way to the group: `[1, 0]` is the first one inside of the second. */
  readonly path: readonly number[];
  /** Missing when it is about the whole group. */
  readonly index?: number;
  readonly widget?: string;
}

/** What somebody has to know to find something odd. */
export interface HintSources {
  /** The places the template has. */
  readonly places: readonly string[];
  /** As in `Date.now()`, for what is only there for a while. */
  readonly now: number;
  isKnown(widget: string): boolean;
  isOn(widget: string): boolean;
}

/**
 * What people won't see, or see twice, though somebody put it there. Nothing of
 * it breaks a page, so it is only said and never forbidden.
 */
export function layoutHints(
  slots: Slots,
  { places, now, isKnown, isOn }: HintSources,
): readonly LayoutHint[] {
  const seen = new Set<string>();
  return Object.entries(slots).flatMap(([slot, sections]) =>
    sections.flatMap((section, index) =>
      places.includes(slot)
        ? inGroup(section, slot, [index])
        : {
            text: 'The template has no place called {place}',
            slot,
            path: [index],
          },
    ),
  );

  function inGroup(
    { arrange, widgets, sections = [], when }: Section,
    slot: string,
    path: readonly number[],
  ): readonly LayoutHint[] {
    if (!widgets.length && !sections.length && arrange !== OF_THE_LISTING) {
      return [{ text: 'A group in {place} is empty', slot, path }];
    }
    if (whyNobody(when, now)) {
      return [{ text: 'Nobody sees one of the groups in {place}', slot, path }];
    }
    const found = widgets.flatMap((placement, index) => {
      const text = hintAbout(placement);
      const { widget } = placement;
      return text ? [{ text, slot, path, index, widget }] : [];
    });
    const inside = sections.flatMap((one, index) =>
      inGroup(one, slot, [...path, index]),
    );
    return [...found, ...inside];
  }

  function hintAbout(placement: WidgetPlacement): string | undefined {
    const { widget, when, fallback } = placement;
    // Something else takes its place then, which is what somebody wanted.
    if (!fallback && !isKnown(widget)) return '{widget} doesn’t exist any more';
    if (!fallback && !isOn(widget)) {
      return '{widget} is hidden, because its module is off';
    }
    if (whyNobody(when, now)) return 'Nobody sees {widget}';
    return isSeen(placement)
      ? '{widget} is on the page twice, and looks the same'
      : undefined;
  }

  /** One for phones and one for large screens are never seen together. */
  function isSeen({ widget, design, options, only, when }: WidgetPlacement) {
    const key = JSON.stringify([widget, design, options, only, when]);
    const isAgain = seen.has(key);
    seen.add(key);
    return isAgain;
  }
}
