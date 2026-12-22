/** What a route can look at. Short and fixed: it isn't a rule language. */
export interface SourceFacts {
  readonly category?: string;
  readonly country?: string;
  readonly language?: string;
}

/** One line of a market's `sources`: who answers, and for what. */
export interface SourceRoute {
  /** All of it has to be true. Without it, the route is for everything. */
  readonly for?: SourceFacts;
  /** The source's folder, such as `dealer-feed`. */
  readonly use: string;
}

/** By kind of data, such as `listing`. */
export type SourceRoutes = Readonly<Record<string, readonly SourceRoute[]>>;

/** The first route that fits wins, so the general ones go last. */
export function chooseSource(
  routes: readonly SourceRoute[],
  facts: SourceFacts = {},
): string | undefined {
  return routes.find(({ for: wanted = {} }) =>
    (Object.keys(wanted) as (keyof SourceFacts)[]).every(
      (fact) => wanted[fact] === undefined || wanted[fact] === facts[fact],
    ),
  )?.use;
}
