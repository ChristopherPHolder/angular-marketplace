import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { RouteRepository } from '@marketplace/entities/route/data-access';
import {
  Route,
  RouteDraft,
  canRouteBecome,
  selectRoutes,
} from '@marketplace/entities/route/model';
import { routeMother } from './route.mother';

/**
 * Keeps rounds in memory and really lists, finds and changes them.
 * Tell it what there is with `setRoutes()`.
 */
@Service({ autoProvided: false })
export class RouteRepositoryFake
  implements Pick<RouteRepository, keyof RouteRepository>
{
  private items: readonly Route[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setRoutes(items: readonly Route[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getRoutes(): readonly Route[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Route>> {
    this.check();
    return selectRoutes(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Route[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Route> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no round ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: RouteDraft): Promise<Route> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = routeMother.build({ status: 'planned', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<RouteDraft>): Promise<Route> {
    const before = await this.get(id);
    if (changes.status && !canRouteBecome(before, changes.status)) {
      throw new ApiError(
        409,
        `${before.status} can't become ${changes.status}`,
      );
    }
    const after = { ...before, ...changes };
    this.items = this.items.map((one) => (one.id === id ? after : one));
    return after;
  }

  async remove(id: string): Promise<void> {
    await this.get(id);
    this.items = this.items.filter((one) => one.id !== id);
  }

  private check(): void {
    if (this.problem) throw this.problem;
  }
}

export function provideRouteRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    RouteRepositoryFake,
    { provide: RouteRepository, useExisting: RouteRepositoryFake },
  ]);
}
