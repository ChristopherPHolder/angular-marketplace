/** What a market can choose about this widget. */
export interface RouteMapOptions {
  readonly title: string;
  readonly attribute: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const ROUTE_MAP_DEFAULTS: RouteMapOptions = {
  title: 'How to get there',
  attribute: 'route',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readRouteMapOptions(
  options: Partial<RouteMapOptions> = {},
): RouteMapOptions {
  return { ...ROUTE_MAP_DEFAULTS, ...options };
}
