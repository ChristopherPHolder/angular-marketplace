import { PageBlock } from '@marketplace/core/areas/util';
import {
  PageConfiguration,
  Slots,
  sectionsIn,
} from '@marketplace/core/configuration/util';
import { planPage } from '@marketplace/core/layout/util';
import { LayoutBlock } from '@marketplace/studio/markets/data-access';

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

export const countWidgets = (slots: Slots) =>
  sectionsIn(slots).reduce((sum, { widgets }) => sum + widgets.length, 0);
