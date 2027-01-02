import type { WidgetPlacement } from '../market-configuration';

/** What people recognize a market by, in its header, in its footer and in its letters. */
export interface MarketIdentity {
  /** The address of a picture that stands for the name. */
  readonly logo?: string;
  /** Of that picture, in pixels. They keep its place free, so nothing beside it moves when it arrives. */
  readonly logoSize?: { readonly width: number; readonly height: number };
  readonly phone?: string;
  readonly email?: string;
  /** Where to find it, such as a street and a city, or `Online`. */
  readonly place?: string;
  readonly profiles?: readonly SocialProfile[];
  readonly header?: HeaderChoices;
  readonly footer?: FooterChoices;
  /** The few places a phone keeps within reach of the thumb. Nothing without it. */
  readonly tabs?: readonly TabChoice[];
  readonly entrance?: EntranceChoices;
  /** The ones people can choose from. Without it, every one the app speaks. */
  readonly languages?: readonly string[];
  /** Files with letters, for a theme that names them. */
  readonly fonts?: readonly MarketFont[];
}

/** The pages to sign in, to open an account and the like. */
export interface EntranceChoices {
  /** Behind the form, on the market's own server. */
  readonly picture?: string;
  /** Signing in and opening an account side by side, instead of a link below the form. */
  readonly tabs?: boolean;
}

/** Where a market is on other sites. */
export interface SocialProfile {
  readonly label: string;
  /** Always `https`. */
  readonly address: string;
  readonly icon?: string;
}

export interface HeaderChoices {
  /** Whether it has a search field. It does, unless this says `false`. */
  readonly search?: boolean;
  /** Whether it shows the profiles too. */
  readonly profiles?: boolean;
  /** Offers an account next to signing in. */
  readonly signUp?: boolean;
  /** The one thing the market wants people to do. */
  readonly action?: { readonly label: string; readonly path: string };
}

export interface TabChoice {
  readonly label: string;
  /** Within the market. Empty for its first page. */
  readonly path: string;
  readonly icon: string;
  /** The one thing the market wants people to do. */
  readonly stands?: 'out';
}

/** What stands at the end of every page, instead of what the app says there. */
export interface FooterChoices {
  readonly text?: string;
  readonly columns?: readonly {
    readonly title: string;
    readonly links: readonly {
      readonly label: string;
      readonly path: string;
    }[];
  }[];
  /** After the columns, such as the newest listings. */
  readonly widgets?: readonly WidgetPlacement[];
}

export interface MarketFont {
  /** As the theme calls it. */
  readonly family: string;
  /** On the market's own server, and `woff2`: `/market-files/shoes/files/body.woff2`. */
  readonly file: string;
  /** Such as `400`, or `100 900` for a file with all of them. */
  readonly weights?: string;
  /**
   * What people read until the file is here, as wide and as high as it, so no
   * line breaks elsewhere when it arrives. The theme names it after the family:
   * `"Harbour Sans", "Harbour Sans Stand-in", sans-serif`.
   */
  readonly standIn?: FontStandIn;
}

/** How a font differs from Arial, in percent. */
export interface FontStandIn {
  /** How much wider its letters run: `107.2`. */
  readonly size: number;
  /** The same for bold letters, where that differs. */
  readonly boldSize?: number;
  /** How far its letters reach above and below the line, of their own size: `100` and `25`. */
  readonly ascent?: number;
  readonly descent?: number;
}
