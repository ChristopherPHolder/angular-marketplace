import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { VenueEventRepository } from '@marketplace/entities/venue-event/data-access';
import {
  VenueEvent,
  VenueEventDraft,
  canVenueEventBecome,
  selectVenueEvents,
} from '@marketplace/entities/venue-event/model';
import { venueEventMother } from './venue-event.mother';

/**
 * Keeps events in memory and really lists, finds and changes them.
 * Tell it what there is with `setVenueEvents()`.
 */
@Service({ autoProvided: false })
export class VenueEventRepositoryFake
  implements Pick<VenueEventRepository, keyof VenueEventRepository>
{
  private items: readonly VenueEvent[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setVenueEvents(items: readonly VenueEvent[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getVenueEvents(): readonly VenueEvent[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<VenueEvent>> {
    this.check();
    return selectVenueEvents(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly VenueEvent[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<VenueEvent> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no event ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: VenueEventDraft): Promise<VenueEvent> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = venueEventMother.build({ status: 'draft', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(
    id: string,
    changes: Partial<VenueEventDraft>,
  ): Promise<VenueEvent> {
    const before = await this.get(id);
    if (changes.status && !canVenueEventBecome(before, changes.status)) {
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

export function provideVenueEventRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    VenueEventRepositoryFake,
    { provide: VenueEventRepository, useExisting: VenueEventRepositoryFake },
  ]);
}
