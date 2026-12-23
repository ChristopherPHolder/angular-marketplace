/** Something that doesn't fit in a parcel, and how far it goes. */
export interface Load {
  readonly kilometers: number;
  readonly kilograms: number;
  /** Driven, rolled or pushed. Otherwise somebody has to lift it. */
  readonly canRoll: boolean;
  readonly hasStairs: boolean;
}

/** How soon somebody comes. */
export interface CarriageService {
  readonly id: 'tour' | 'day' | 'tomorrow';
  readonly name: string;
  readonly text: string;
  /** Compared with a day somebody chooses. */
  readonly share: number;
}

/** What one of them would cost. An example, never an offer. */
export interface CarriagePrice {
  readonly service: CarriageService;
  readonly total: number;
}

/** From slow to fast. */
export const CARRIAGE_SERVICES: readonly CarriageService[] = [
  {
    id: 'tour',
    name: 'On the next tour',
    text: 'Within ten days, together with others',
    share: 0.8,
  },
  { id: 'day', name: 'On your day', text: 'You choose the day', share: 1 },
  {
    id: 'tomorrow',
    name: 'Tomorrow',
    text: 'A driver only for you',
    share: 1.5,
  },
];

/** What each kilometer costs with the vehicle it takes, up to so many kilograms. */
const VEHICLES = [
  { upTo: 100, perKilometer: 0.6 },
  { upTo: 1000, perKilometer: 1.1 },
  { upTo: 3500, perKilometer: 1.7 },
  { upTo: 40_000, perKilometer: 2.6 },
];
/** Coming, loading and unloading. */
const START = 60;
/** In percent of the way, for a second person or a crane. */
const LIFTING = 25;
const STAIRS = 45;

/**
 * What it costs to move something, from slow to fast: a start, the way with
 * the smallest vehicle that carries it, and the work it takes to load it.
 * In whole units. Empty when it is too heavy for the road.
 */
export function carriagePrices({
  kilometers,
  kilograms,
  canRoll,
  hasStairs,
}: Load): readonly CarriagePrice[] {
  const vehicle = VEHICLES.find(({ upTo }) => kilograms <= upTo);
  if (!vehicle) return [];
  const way = kilometers * vehicle.perKilometer;
  const lifting = canRoll ? 0 : (way * LIFTING) / 100;
  const usual = START + way + lifting + (hasStairs ? STAIRS : 0);
  return CARRIAGE_SERVICES.map((service) => ({
    service,
    total: Math.round(usual * service.share),
  }));
}
