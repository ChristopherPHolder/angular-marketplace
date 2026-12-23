import { Section, Slots, WidgetPlacement } from './market-configuration';

/** Every section, also those inside of others, in the order people read them. */
export function sectionsIn(slots: Slots): readonly Section[] {
  return Object.values(slots).flat().flatMap(withThoseInside);
}

/** Every widget somebody could see, also those that only stand in for another. */
export function placementsIn(slots: Slots): readonly WidgetPlacement[] {
  return sectionsIn(slots).flatMap(({ widgets }) =>
    widgets.flatMap(withFallbacks),
  );
}

const withThoseInside = (section: Section): readonly Section[] => [
  section,
  ...(section.sections ?? []).flatMap(withThoseInside),
];

const withFallbacks = (placement: WidgetPlacement): WidgetPlacement[] => [
  placement,
  ...(placement.fallback ? withFallbacks(placement.fallback) : []),
];
