/** What the law wants from a market, country by country. */
export interface LegalRules {
  readonly documents?: readonly LegalDocument[];
  readonly notices?: readonly LegalNotice[];
}

/** Terms, how data is used, and whatever else people have to be able to read. */
export interface LegalDocument {
  /** As in its address: `terms`. */
  readonly name: string;
  readonly title: string;
  /** In the languages of the market. The text itself is Markdown. */
  readonly texts: Readonly<Record<string, string>>;
  /** Such as `DE`. Missing means everywhere without one of its own. */
  readonly countries?: readonly string[];
  /** Such as `2026-07-01`. */
  readonly from: string;
  /** Whoever hasn't agreed to this one is asked, before they buy or sell. */
  readonly needsConsent?: boolean;
}

/** A sentence people have to see at the right moment. */
export interface LegalNotice {
  readonly name: string;
  readonly text: string;
  readonly at: 'listing' | 'checkout' | 'selling' | 'footer';
  readonly countries?: readonly string[];
  /** Only about these kinds of listing. */
  readonly kinds?: readonly string[];
}
