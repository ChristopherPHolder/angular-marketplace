import type { Audience } from './rules/audience';
import type { LegalRules } from './rules/legal-rules';
import type { LoyaltyRules } from './rules/loyalty-rules';
import type { MarketIdentity } from './rules/market-identity';
import type { MarketTest } from './rules/market-test';
import type { RenderingRules } from './rules/rendering-rules';
import type { SearchTuning } from './rules/search-tuning';
import type { SellingRules } from './rules/selling-rules';
import type { WebAddresses } from './rules/web-addresses';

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
  /**
   * What the market wrote itself, such as its menu, in other languages: by
   * language, then by the words in its own. A browser never gets all of them,
   * it asks for the texts of one language.
   */
  readonly translations?: Translations;
  /** Domains this market switched on, such as `purchase/bag`. */
  readonly modules: readonly string[];
  /**
   * How a domain does business here, by its name in `modules`, such as how many
   * days somebody has to send something back. A server reads the same ones.
   */
  readonly rules?: Readonly<Record<string, Options>>;
  /** Listing types and what can be said about them. */
  readonly catalog: Readonly<Record<string, ListingType>>;
  /**
   * What people here own and buy for, such as their bike or their garden, and
   * what they can say about it. Parts and care are compared with that.
   */
  readonly things?: Readonly<Record<string, OwnedKind>>;
  readonly navigation: readonly NavigationItem[];
  readonly frame: string;
  /** Those of the frame above. What it doesn't know is left out. */
  readonly frameOptions: Options;
  /** By page, such as `listing-details`. */
  readonly pages: Readonly<Record<string, PageConfiguration>>;
  /** What happens when, such as `opening-a-listing: side-panel`. */
  readonly interactions: Readonly<Record<string, string>>;
  readonly notifications: readonly NotificationRule[];
  readonly experiments: Readonly<Record<string, string>>;
  /** What it asks before it learns from a visit. Without it, it asks for everything. */
  readonly consent?: ConsentRules;
  /** How selling works here. Without it, everything the app can do is open. */
  readonly selling?: SellingRules;
  readonly search?: SearchTuning;
  readonly legal?: LegalRules;
  readonly addresses?: WebAddresses;
  readonly audiences?: readonly Audience[];
  readonly tests?: readonly MarketTest[];
  /** Points for what people buy. What is missing is the usual, see `account/loyalty`. */
  readonly loyalty?: LoyaltyRules;
  /** Its logo, how to reach it, and what stands around every page. */
  readonly identity?: MarketIdentity;
  /** How its pages get to the browser. Without it, drawn by the server and sent whole. */
  readonly rendering?: RenderingRules;
}

/**
 * What a visit can be used for, apart from what a market needs to work:
 *
 * - `measuring`: which pages and buttons people use
 * - `suggestions`: what somebody looked at, to suggest more of it
 * - `marketing`: showing somebody the market's offers again on other sites
 */
export type Purpose = 'measuring' | 'suggestions' | 'marketing';

export interface ConsentRules {
  readonly purposes?: readonly Purpose[];
  /** What happens until somebody answers. The law decides, not taste. */
  readonly before?: 'nothing' | 'everything';
  /** A higher one asks everybody again. */
  readonly version?: number;
}

export type Translations = Readonly<
  Record<string, Readonly<Record<string, string>>>
>;

/** What stands where, by the name of the slot. */
export type Slots = Readonly<Record<string, readonly Section[]>>;

export interface PageConfiguration {
  /** The page template. Empty for a page whose parts stand below and beside each other. */
  readonly template: string;
  readonly options?: Options;
  readonly slots: Slots;
  /**
   * The slots where the market's own sections stand instead of what the page
   * itself brings, and not next to it. Something in them has to say what the
   * page is about, and be its heading.
   */
  readonly replaces?: readonly string[];
  /** Wins from the market's own choices on this page. */
  readonly interactions?: Readonly<Record<string, string>>;
}

export interface Section {
  readonly arrange: string;
  readonly options?: Options;
  readonly widgets: readonly WidgetPlacement[];
  /** Sections inside of this one, after its widgets, such as columns in a tab. */
  readonly sections?: readonly Section[];
  /** What a section around it calls it, such as on a tab. */
  readonly label?: string;
  /** Words around it and something behind it. */
  readonly look?: SectionLook;
  /** Without it, everybody sees it all the time. */
  readonly when?: Condition;
  /**
   * On a phone it comes before or after everything else in its slot. Only what
   * people see changes, so use it where the order says nothing.
   */
  readonly onPhone?: 'first' | 'last';
}

/** What makes a part of a page stand out: a heading, and a ground across the whole window. */
export interface SectionLook {
  /**
   * `top` for the first part of a page: it goes up under a header in the main
   * color, which is clear over it, and its title is what the page is called.
   */
  readonly at?: 'top';
  /**
   * The colors come from the theme: `--color-surface`, `--color-tint`,
   * `--color-strong`, `--color-primary`. A `panel` is only as wide as the page.
   */
  readonly ground?: 'soft' | 'tinted' | 'strong' | 'main' | 'picture' | 'panel';
  /** How it begins: `waves` wash over the end of the part before it. */
  readonly edge?: 'waves';
  /** Pictures that float on those waves, by their address on the market's own server. */
  readonly afloat?: readonly string[];
  /** For `picture`: its address on the market's own server. */
  readonly picture?: string;
  /** A few words in a pill above the title. */
  readonly badge?: string;
  readonly title?: string;
  /** Words of the title that have the color of the buttons. */
  readonly mark?: string;
  readonly text?: string;
  /** The room above and below. */
  readonly space?: 'none' | 'little' | 'much';
  /**
   * Where all of that stands. Above, without it. `beside-tabs` is on one line
   * with the tabs of the section, `beside-arrows` with those of a carousel.
   */
  readonly heading?:
    | 'above'
    | 'beside'
    | 'centred'
    | 'beside-tabs'
    | 'beside-arrows';
  /** Where there is more of it. */
  readonly link?: {
    readonly label: string;
    readonly path: string;
    readonly as?: 'link' | 'button';
    /** Next to the title, or after everything else. */
    readonly at?: 'title' | 'end';
  };
}

/**
 * Who sees something, and when. All of it has to be true. It decides what is
 * drawn and protects nothing: everybody can read the configuration.
 */
export interface Condition {
  readonly signedIn?: boolean;
  /** Whether they act for a company. */
  readonly company?: boolean;
  /** What they may do, such as `listing.publish`. */
  readonly permission?: string;
  /** One of these groups of people. The backend decides who belongs to which. */
  readonly audiences?: readonly string[];
  /** One of these kinds of listing, on a page about a listing. */
  readonly listingTypes?: readonly string[];
  /**
   * Half of the visitors, the same ones every time. `a` is also for whoever
   * comes for the first time, so it should be what everybody saw before.
   */
  readonly experiment?: { readonly name: string; readonly group: 'a' | 'b' };
  /** The moment it appears, such as `2026-11-27T08:00:00+01:00`. */
  readonly from?: string;
  /** The moment it is gone. */
  readonly until?: string;
}

/**
 * How a section is arranged that makes room for what the kind of listing on the
 * page brings: `{ arrange: OF_THE_LISTING, widgets: [] }`. Without one it comes
 * last in the slot.
 */
export const OF_THE_LISTING = 'of-the-listing';

export interface WidgetPlacement {
  /** Where it lives: `<area>/<domain>/<widget>`. */
  readonly widget: string;
  readonly design?: string;
  readonly options?: Options;
  /** Shown next to it by arrangements that need a name, such as tabs. */
  readonly label?: string;
  /** Hidden on the other screen, with CSS. It still loads, so use it rarely. */
  readonly only?: 'phone' | 'desktop';
  readonly when?: Condition;
  /** Drawn instead when the widget is missing, switched off or breaks. */
  readonly fallback?: WidgetPlacement;
}

export interface NavigationItem {
  readonly label: string;
  /** Within the market, such as `search`. */
  readonly path: string;
  readonly icon?: string;
  readonly module?: string;
  readonly permission?: string;
  /** More of the same, which open below it. */
  readonly children?: readonly NavigationItem[];
}

export interface NotificationRule {
  readonly topic: string;
  readonly show: 'toast' | 'banner' | 'inbox' | 'nothing';
}

export interface ListingType {
  readonly label: string;
  readonly attributes: readonly AttributeDefinition[];
  /** Nobody counts how many are left, such as the seats of an online course. */
  readonly endless?: boolean;
  /** What only listings of this kind show on their page, next to what the market put there. */
  readonly slots?: Slots;
}

/** Something people own and buy for, such as their bike. */
export interface OwnedKind extends Omit<ListingType, 'slots' | 'endless'> {
  /**
   * The kinds of listing it is compared with, such as `tyre`. Missing means all
   * of them. Both are compared by the questions that have the same name.
   */
  readonly goesWith?: readonly string[];
}

export interface AttributeDefinition {
  readonly name: string;
  readonly label: string;
  /** One of the libraries in `fields/`. */
  readonly type: string;
  readonly unit?: string;
  readonly options?: readonly string[];
  readonly group?: string;
  /** How people narrow results down by it. `menu` takes one answer from a list that opens. */
  readonly filter?: 'range' | 'list' | 'menu' | 'yes-no';
  /** The name of an icon that stands for it where there is no room for its label. */
  readonly icon?: string;
  readonly onCard?: boolean;
  /** Its answer stands on the picture of a card, such as `For sale`. */
  readonly onPicture?: boolean;
  readonly required?: boolean;
  /** What only this type of field knows, such as the columns of a table. It reads them itself. */
  readonly settings?: Options;
}
