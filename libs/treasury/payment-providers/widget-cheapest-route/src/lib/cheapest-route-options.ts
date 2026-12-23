/** What a market can choose about this widget. */
export interface CheapestRouteOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const CHEAPEST_ROUTE_DEFAULTS: CheapestRouteOptions = {
  title: 'Cheapest routes',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readCheapestRouteOptions(
  options: Partial<CheapestRouteOptions> = {},
): CheapestRouteOptions {
  const chosen = { ...CHEAPEST_ROUTE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
