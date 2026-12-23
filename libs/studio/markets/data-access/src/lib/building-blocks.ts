import {
  ModuleBlock,
  PageBlock,
  WidgetBlock,
} from '@marketplace/core/areas/util';
import {
  LayoutKind,
  OptionsDeclaration,
  PageStart,
} from '@marketplace/core/layout/util';
import { WidgetSettings } from '@marketplace/core/widgets/util';

/** One of a few, with the words people in the studio read. */
export interface Choice {
  readonly value: string;
  readonly label: string;
}

export interface LayoutBlock {
  readonly kind: LayoutKind;
  readonly name: string;
  readonly label: string;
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

/** What belongs to no area. */
export interface SharedBlocks {
  readonly layouts: readonly LayoutBlock[];
  readonly interactions: readonly InteractionBlock[];
  readonly topics: readonly TopicBlock[];
  readonly fieldTypes: readonly Choice[];
}

/** Everything a market can be made of. Plain data, the same for every market. */
export interface Blocks extends SharedBlocks {
  readonly modules: readonly ModuleBlock[];
  readonly pages: readonly PageBlock[];
  readonly widgets: readonly WidgetBlock[];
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
