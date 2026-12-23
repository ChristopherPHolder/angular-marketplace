import type { RouteStatus, RouteStopTask } from './route-options';

export interface RouteStop {
  readonly address: string;
  readonly task: RouteStopTask;
  readonly done: boolean;
}

/** One round, whichever source it comes from. */
export interface Route {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: RouteStatus;
  readonly name: string;
  readonly vehicleId?: string;
  readonly vehicleName?: string;
  readonly userId?: string;
  readonly userName?: string;
  readonly startsAt: string;
  /** In kilometers. */
  readonly distance: number;
  readonly stops: readonly RouteStop[];
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type RouteDraft = Omit<
  Route,
  'id' | 'vehicleName' | 'userName' | 'status'
> & {
  /** Without it, a new one starts as `planned`. */
  readonly status?: RouteStatus;
};
