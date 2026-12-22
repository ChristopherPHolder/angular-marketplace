import { PerScreen, Screen } from './per-screen';

export type Options = Readonly<Record<string, unknown>>;

/** Everything that makes one market different from another. Data only, never code. */
export interface MarketConfiguration {
  /** Also the first part of its address: `/sneakers/search`. */
  readonly market: string;
  readonly name: string;
  readonly language: string;
  readonly currency: string;
  readonly theme: Readonly<Record<string, string>>;
  /** Replacements for the app's own texts, by the English text. */
  readonly texts: Readonly<Record<string, string>>;
  /** Domains this market switched on, such as `purchase/bag`. */
  readonly modules: readonly string[];
  /** Listing types and what can be said about them. */
  readonly catalog: Readonly<Record<string, ListingType>>;
  readonly navigation: readonly NavigationItem[];
  readonly frame: PerScreen<string>;
  /** By page, such as `listing-details`. */
  readonly pages: Readonly<Record<string, PageConfiguration>>;
  /** What happens when, such as `opening-a-listing: side-panel`. */
  readonly interactions: Readonly<Record<string, string>>;
  readonly notifications: readonly NotificationRule[];
  readonly experiments: Readonly<Record<string, string>>;
}

export interface PageConfiguration {
  /** The page template. */
  readonly template: PerScreen<string>;
  readonly options?: Options;
  readonly slots: Readonly<Record<string, readonly Section[]>>;
  /** Wins from the market's own choices on this page. */
  readonly interactions?: Readonly<Record<string, string>>;
}

export interface Section {
  readonly arrange: PerScreen<string>;
  readonly options?: Options;
  readonly widgets: readonly WidgetPlacement[];
}

export interface WidgetPlacement {
  /** Where it lives: `<area>/<domain>/<widget>`. */
  readonly widget: string;
  readonly design?: PerScreen<string>;
  readonly options?: Options;
  /** Shown next to it by arrangements that need a name, such as tabs. */
  readonly label?: string;
  /** Leave it out on the other screen. */
  readonly only?: Screen;
}

export interface NavigationItem {
  readonly label: string;
  /** Within the market, such as `search`. */
  readonly path: string;
  readonly icon?: string;
  readonly module?: string;
  readonly permission?: string;
}

export interface NotificationRule {
  readonly topic: string;
  readonly show: 'toast' | 'banner' | 'inbox' | 'nothing';
}

export interface ListingType {
  readonly label: string;
  readonly attributes: readonly AttributeDefinition[];
}

export interface AttributeDefinition {
  readonly name: string;
  readonly label: string;
  /** One of the libraries in `fields/`. */
  readonly type: string;
  readonly unit?: string;
  readonly options?: readonly string[];
  readonly group?: string;
  readonly filter?: 'range' | 'list' | 'yes-no';
  readonly onCard?: boolean;
  readonly required?: boolean;
}
