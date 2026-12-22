import { MetricName } from './metrics';

/** One way to split a number, such as by country. */
export interface ReportSplit {
  /** What the server calls it: `reports/views/by/country`. */
  readonly name: string;
  /** What one part is: `Country`. */
  readonly label: string;
  /** The heading above the parts: `By country`. */
  readonly heading: string;
  /** The only number it makes sense for. Otherwise it goes for all of them. */
  readonly metric?: MetricName;
  /** Where a part leads: this page with its id at the end. */
  readonly link?: string;
  /** Who can go there. */
  readonly permission?: string;
}

/**
 * Everything that makes one report different from another. `ReportPage` shows
 * it, and the route brings it along: `data: { report: TRAFFIC }`.
 */
export interface ReportDescription {
  /** Its address in the configuration: `insights/traffic/traffic`. */
  readonly page: string;
  readonly title: string;
  readonly intro: string;
  /** The most telling one first. */
  readonly metrics: readonly MetricName[];
  /**
   * How the chosen number is drawn: day by day, or as its largest parts.
   * Without it, as a line.
   */
  readonly drawnAs?: 'line' | 'area' | 'bars' | 'funnel';
  readonly splits?: readonly ReportSplit[];
  /**
   * `similar` for a report that compares a shop with others like it. People can
   * choose days instead. The others start with the days before.
   */
  readonly comparedWith?: 'similar';
  /** For a forecast: it is about the next weeks instead of the last days. */
  readonly looksAhead?: true;
  /** What the id in the address is, such as `listing`. The rest is about all of them. */
  readonly scope?: string;
  /** The report about all of them. */
  readonly parent?: { readonly path: string; readonly title: string };
  /** What can be done about it. They get the id as `listingId`. */
  readonly actions?: readonly ReportAction[];
  readonly notes?: readonly ReportNote[];
}

export interface ReportAction {
  readonly name: string;
  readonly label: string;
  readonly icon: 'sparkles' | 'edit' | 'eye';
}

/** What to make of the numbers. */
export interface ReportNote {
  readonly heading: string;
  readonly text: string;
}
