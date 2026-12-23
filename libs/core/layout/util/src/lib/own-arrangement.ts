import { SettingDocument } from '@marketplace/core/configuration/util';
import { PagePlan, SectionPlan, widgetsOf } from './page-plan';

/**
 * How somebody, or their group, wants a page: what is left out and what comes
 * first, by the names of widgets. It outlives changes of the market's layout,
 * because widgets it doesn't know stay where the market put them.
 */
export interface Arrangement {
  readonly hidden: readonly string[];
  readonly order: readonly string[];
}

export interface SavedArrangement extends Arrangement {
  readonly name: string;
}

export interface OwnLayout extends Arrangement {
  /** Arrangements somebody kept under a name, to switch between. */
  readonly saved: readonly SavedArrangement[];
}

export const AS_THE_MARKET_HAS_IT: Arrangement = { hidden: [], order: [] };

const namesIn = (value: unknown): readonly string[] =>
  Array.isArray(value)
    ? value.filter((name): name is string => typeof name === 'string')
    : [];

export function readOwnLayout({
  hidden,
  order,
  saved,
}: SettingDocument): OwnLayout {
  return {
    hidden: namesIn(hidden),
    order: namesIn(order),
    saved: (Array.isArray(saved) ? (saved as SettingDocument[]) : [])
      .filter((one) => typeof one?.['name'] === 'string')
      .map((one) => ({
        name: String(one['name']),
        hidden: namesIn(one['hidden']),
        order: namesIn(one['order']),
      })),
  };
}

/** The same page with its widgets hidden and reordered. */
export function rearrange(plan: PagePlan, own: Arrangement): PagePlan {
  if (!own.hidden.length && !own.order.length) return plan;
  return {
    ...plan,
    slots: Object.fromEntries(
      Object.entries(plan.slots)
        .map(([slot, sections]) => [slot, arranged(sections, own)] as const)
        .filter(([, sections]) => sections.length > 0),
    ),
  };
}

/** Every widget somebody could hide or move, in the order they have it. */
export function arrangeable(
  plan: PagePlan,
  own: Arrangement,
): readonly string[] {
  const all = rearrange(plan, { ...own, hidden: [] });
  return [
    ...new Set(
      Object.values(all.slots)
        .flat()
        .flatMap(widgetsOf)
        .map(({ widget }) => widget),
    ),
  ];
}

/** Moves one name up or down among the others, `by` -1 or 1. */
export function moved(
  names: readonly string[],
  name: string,
  by: number,
): readonly string[] {
  const from = names.indexOf(name);
  const to = from + by;
  if (from < 0 || to < 0 || to >= names.length) return names;
  return names.toSpliced(from, 1).toSpliced(to, 0, name);
}

function arranged(
  sections: readonly SectionPlan[],
  own: Arrangement,
): SectionPlan[] {
  const rank = (widget: string) => {
    const at = own.order.indexOf(widget);
    return at < 0 ? own.order.length : at;
  };
  return sections
    .map((section) => ({
      ...section,
      widgets: section.widgets
        .filter(({ placement }) => !own.hidden.includes(placement.widget))
        .toSorted(
          (a, b) => rank(a.placement.widget) - rank(b.placement.widget),
        ),
      sections: arranged(section.sections, own),
    }))
    .filter(({ widgets, sections }) => widgets.length + sections.length > 0)
    .toSorted((a, b) => firstRank(a, rank) - firstRank(b, rank));
}

const firstRank = (section: SectionPlan, rank: (widget: string) => number) =>
  Math.min(...widgetsOf(section).map(({ widget }) => rank(widget)));
