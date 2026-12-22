import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { VenueRepository } from '@marketplace/entities/venue/data-access';
import {
  Venue,
  VenueDraft,
  canVenueBecome,
  selectVenues,
} from '@marketplace/entities/venue/model';
import { venueMother } from './venue.mother';

/**
 * Keeps halls in memory and really lists, finds and changes them.
 * Tell it what there is with `setVenues()`.
 */
@Service({ autoProvided: false })
export class VenueRepositoryFake
  implements Pick<VenueRepository, keyof VenueRepository>
{
  private items: readonly Venue[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setVenues(items: readonly Venue[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getVenues(): readonly Venue[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Venue>> {
    this.check();
    return selectVenues(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Venue[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Venue> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no hall ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: VenueDraft): Promise<Venue> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = venueMother.build({ status: 'draft', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<VenueDraft>): Promise<Venue> {
    const before = await this.get(id);
    if (changes.status && !canVenueBecome(before, changes.status)) {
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

export function provideVenueRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    VenueRepositoryFake,
    { provide: VenueRepository, useExisting: VenueRepositoryFake },
  ]);
}
