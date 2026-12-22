import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { ListingRepository } from '@marketplace/entities/listing/data-access';
import {
  Listing,
  ListingDraft,
  canListingBecome,
  selectListings,
} from '@marketplace/entities/listing/model';
import { listingMother } from './listing.mother';

/**
 * Keeps listings in memory and really lists, finds and changes them.
 * Tell it what there is with `setListings()`.
 */
@Service({ autoProvided: false })
export class ListingRepositoryFake
  implements Pick<ListingRepository, keyof ListingRepository>
{
  private items: readonly Listing[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setListings(items: readonly Listing[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getListings(): readonly Listing[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Listing>> {
    this.check();
    return selectListings(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Listing[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Listing> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no listing ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: ListingDraft): Promise<Listing> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = listingMother.build({ status: 'draft', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<ListingDraft>): Promise<Listing> {
    const before = await this.get(id);
    if (changes.status && !canListingBecome(before, changes.status)) {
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

export function provideListingRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    ListingRepositoryFake,
    { provide: ListingRepository, useExisting: ListingRepositoryFake },
  ]);
}
