/** How selling works in a market: what sellers can choose, what it costs, and what buyers go through. */
export interface SellingRules {
  /**
   * By the way of selling, such as `auction`. One that isn't here can't be
   * chosen. Without any of them, every way is open.
   */
  readonly ways?: Readonly<Record<string, WayToSell>>;
  /**
   * What sellers can ask a price in, with the currency of the market among
   * them. Missing means only that one. Nothing is converted: a search by price
   * compares the numbers.
   */
  readonly currencies?: readonly string[];
  /** The first that fits a sale counts, so the special ones stand before the usual one. */
  readonly fees?: readonly FeeRule[];
  readonly limits?: SellingLimits;
  /** What happens to a sale that stands still, by its state: `placed`. */
  readonly deadlines?: Readonly<Record<string, Deadline>>;
  readonly checkout?: CheckoutRules;
}

export interface WayToSell {
  /** Only these kinds of listing, such as `sneaker`. Missing means all. */
  readonly kinds?: readonly string[];
  /** How long one stays, or how long an auction runs. */
  readonly days?: number;
  /** In percent of the price, such as the least an offer or a first bid can be. */
  readonly least?: number;
}

/** What the market keeps of a sale: a share, and a part that is always the same. */
export interface FeeRule {
  readonly name: string;
  readonly kinds?: readonly string[];
  readonly ways?: readonly string[];
  /** Only sales from this price on. */
  readonly from?: number;
  readonly percent: number;
  readonly fixed?: number;
  readonly least?: number;
  readonly most?: number;
}

/** In the currency of the market where it is about money. */
export interface SellingLimits {
  readonly lowestPrice?: number;
  readonly highestPrice?: number;
  readonly fewestPictures?: number;
  /** One seller at the same time. */
  readonly mostListings?: number;
  /** Until something has to be on its way. */
  readonly daysToSend?: number;
  readonly daysToReturn?: number;
}

export interface Deadline {
  readonly days: number;
  readonly then: 'remind' | 'cancel' | 'go-on';
}

export interface CheckoutRules {
  /** Whether somebody can buy without an account. */
  readonly guests?: boolean;
  /** In their order. Missing means those the app brings. */
  readonly steps?: readonly CheckoutStep[];
  /** Such as `Card`. */
  readonly payments?: readonly string[];
}

export interface CheckoutStep {
  readonly name: string;
  /** What it asks, by the name of the question. */
  readonly asks: readonly CheckoutQuestion[];
}

export interface CheckoutQuestion {
  readonly name: string;
  readonly required?: boolean;
}
