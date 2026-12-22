import {
  PageConfiguration,
  Section,
} from '@marketplace/core/configuration/util';
import { SLOT_NAMES, planPage } from '@marketplace/core/layout/util';
import {
  LayoutBlock,
  PageBlock,
  PageKind,
} from '@marketplace/studio/markets/data-access';

type Slots = PageConfiguration['slots'];

/** A page of a market, and how the draft arranges it. */
export interface ArrangedPage {
  readonly block: PageBlock;
  /** Missing as long as nobody arranged it: then it shows only what it is about. */
  readonly configuration?: PageConfiguration;
  /** Missing when the market chose none, or one this app doesn't have. */
  readonly template?: LayoutBlock;
  readonly widgets: number;
  /** Its module is switched on. */
  readonly isOn: boolean;
}

/** The one a page means: a name can exist for several kinds of page. */
export function findTemplate(
  layouts: readonly LayoutBlock[],
  page: PageConfiguration,
): LayoutBlock | undefined {
  const { kinds, name } = planPage(page).template;
  return kinds
    .map((kind) =>
      layouts.find((one) => one.kind === kind && one.name === name),
    )
    .find((one) => one);
}

/** What the configuration calls it: with its kind only when the name isn't enough. */
export function nameOfTemplate(
  layouts: readonly LayoutBlock[],
  { kind, name }: LayoutBlock,
): string {
  const same = layouts.filter(
    (one) =>
      one.name === name && one.kind !== 'arrangement' && one.kind !== 'frame',
  );
  return same.length > 1 ? `${kind}/${name}` : name;
}

/** What stood in a place the new kind of page doesn't have joins `main`. */
export function fitSlots(slots: Slots, kind: PageKind): Slots {
  const places = SLOT_NAMES[kind];
  const homeless = Object.entries(slots)
    .filter(([slot]) => !places.includes(slot))
    .flatMap(([, sections]) => sections);
  if (!homeless.length) return slots;
  const fitting = Object.entries(slots).filter(([slot]) =>
    places.includes(slot),
  );
  const { main = [], ...others }: Record<string, readonly Section[]> =
    Object.fromEntries(fitting);
  return { ...others, main: [...main, ...homeless] };
}

export const countWidgets = (slots: Slots) =>
  Object.values(slots)
    .flat()
    .reduce((sum, { widgets }) => sum + widgets.length, 0);
