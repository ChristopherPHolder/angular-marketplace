import {
  LayoutKind,
  OptionsDeclaration,
  PageStart,
  SharedOnPage,
} from '@marketplace/core/layout/util';
import { WidgetSettings } from '@marketplace/core/widgets/util';

/** One of a few, with the words people in the studio read. */
export interface Choice {
  readonly value: string;
  readonly label: string;
}

/** A part of the business, such as `purchase/bag`. */
export interface ModuleBlock {
  readonly name: string;
  readonly label: string;
  /** Such as `purchase`. */
  readonly area: string;
  readonly about: string;
  /** Switched on along with it. */
  readonly uses: readonly string[];
  /** Nobody can switch it off. */
  readonly isAlwaysOn: boolean;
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
  readonly isForStaff: boolean;
}

export type PageKind = Exclude<LayoutKind, 'frame' | 'arrangement'>;

export interface LayoutBlock {
  readonly kind: LayoutKind;
  readonly name: string;
  readonly label: string;
}

export interface WidgetBlock {
  readonly name: string;
  readonly label: string;
  readonly module: string;
  /** The first one is what it looks like when nobody chooses. */
  readonly designs: readonly string[];
  readonly isForStaff: boolean;
  /** Missing for a widget that keeps to itself. */
  readonly onPage?: SharedOnPage;
}

/** A moment, and what can happen then. */
export interface InteractionBlock {
  readonly name: string;
  readonly label: string;
  readonly choices: readonly Choice[];
  readonly standard: string;
}

/** Something that happens in a market, and that people can be told about. */
export interface TopicBlock {
  readonly name: string;
  readonly label: string;
}

/** Everything a market can be made of. Plain data, the same for every market. */
export interface Blocks {
  readonly modules: readonly ModuleBlock[];
  readonly pages: readonly PageBlock[];
  readonly layouts: readonly LayoutBlock[];
  readonly widgets: readonly WidgetBlock[];
  readonly interactions: readonly InteractionBlock[];
  readonly topics: readonly TopicBlock[];
  readonly fieldTypes: readonly Choice[];
}

/**
 * What the app is built from. Only the app knows that, so it provides this:
 * the studio has no list of widgets or layouts of its own.
 */
export abstract class BuildingBlocks {
  /** The languages the app speaks, such as `de`, in their own words. */
  abstract readonly languages: readonly Choice[];

  /** Loaded once. */
  abstract all(): Promise<Blocks>;

  /** How a page is arranged until a market arranges it, by its name. */
  abstract pageStart(page: string): Promise<PageStart | undefined>;

  /** What can be chosen about a layout, if there is anything. */
  abstract layoutOptions(
    kind: LayoutKind,
    name: string,
  ): Promise<OptionsDeclaration | undefined>;

  /** What can be chosen about a widget, if there is anything. */
  abstract widgetSettings(name: string): Promise<WidgetSettings | undefined>;
}
