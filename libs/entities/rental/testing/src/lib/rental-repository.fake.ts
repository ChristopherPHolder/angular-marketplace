import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { RentalRepository } from '@marketplace/entities/rental/data-access';
import {
  Rental,
  RentalDraft,
  canRentalBecome,
  selectRentals,
} from '@marketplace/entities/rental/model';
import { rentalMother } from './rental.mother';

/**
 * Keeps rentals in memory and really lists, finds and changes them.
 * Tell it what there is with `setRentals()`.
 */
@Service({ autoProvided: false })
export class RentalRepositoryFake
  implements Pick<RentalRepository, keyof RentalRepository>
{
  private items: readonly Rental[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setRentals(items: readonly Rental[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getRentals(): readonly Rental[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Rental>> {
    this.check();
    return selectRentals(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Rental[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Rental> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no rental ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: RentalDraft): Promise<Rental> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = rentalMother.build({ status: 'reserved', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<RentalDraft>): Promise<Rental> {
    const before = await this.get(id);
    if (changes.status && !canRentalBecome(before, changes.status)) {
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

export function provideRentalRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    RentalRepositoryFake,
    { provide: RentalRepository, useExisting: RentalRepositoryFake },
  ]);
}
