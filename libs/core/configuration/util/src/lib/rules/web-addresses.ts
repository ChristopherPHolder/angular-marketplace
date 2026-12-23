/** Where people find a market. */
export interface WebAddresses {
  /** Such as `shop.example.com`. The first one is what search engines see. */
  readonly domains?: readonly WebDomain[];
  readonly redirects?: readonly Redirect[];
}

export interface WebDomain {
  readonly host: string;
  /** Opens the market in this language. */
  readonly language?: string;
}

/** An address that isn't there anymore, and where people find it now. */
export interface Redirect {
  /** Within the market, without a slash in front: `old-page`. */
  readonly from: string;
  readonly to: string;
}
