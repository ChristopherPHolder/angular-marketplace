import { LayoutKind, SharedOnPage } from '@marketplace/core/layout/util';
import { WidgetSettings } from '@marketplace/core/widgets/util';

/** A part of the business, such as `purchase/bag`. */
export interface ModuleBlock {
  readonly name: string;
  readonly label: string;
  /** Such as `purchase`. */
  readonly area: string;
  readonly about: string;
  /** Switched on along with it. */
  readonly uses?: readonly string[];
  /** Nobody can switch it off. */
  readonly isAlwaysOn?: boolean;
}

export interface PageBlock {
  /** As in the configuration: `listing/details/listing-details`. */
  readonly name: string;
  readonly label: string;
  readonly module: string;
  /** Where it is in a market. Missing when it takes more than the address, such as an order. */
  readonly path?: string;
  /** What it is about: a page of `listing` needs one to be shown. */
  readonly about?: string;
  /** The template that suits it best. */
  readonly kind: PageKind;
  /** Only for the people who run the market. */
  readonly isForStaff?: boolean;
}

export type PageKind = Exclude<LayoutKind, 'frame' | 'arrangement'>;

export interface WidgetBlock {
  readonly name: string;
  readonly label: string;
  readonly module: string;
  /** The first one is what it looks like when nobody chooses. Missing when there is only one. */
  readonly designs?: readonly string[];
  readonly isForStaff?: boolean;
  /** Missing for a widget that keeps to itself. */
  readonly onPage?: SharedOnPage;
  /** The widget it is a preset of. What can be chosen is the same as there. */
  readonly like?: string;
}

/** What the studio offers of an area: names and words, and where more is. */
export interface AreaBlocks {
  readonly modules: readonly ModuleBlock[];
  readonly pages: readonly PageBlock[];
  readonly widgets: readonly WidgetBlock[];
  /** What can be chosen about its widgets, by their name. */
  readonly widgetSettings: Readonly<
    Record<string, () => Promise<WidgetSettings>>
  >;
}
