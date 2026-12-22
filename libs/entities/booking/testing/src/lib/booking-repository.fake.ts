import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { BookingRepository } from '@marketplace/entities/booking/data-access';
import {
  Booking,
  BookingDraft,
  canBookingBecome,
  selectBookings,
} from '@marketplace/entities/booking/model';
import { bookingMother } from './booking.mother';

/**
 * Keeps bookings in memory and really lists, finds and changes them.
 * Tell it what there is with `setBookings()`.
 */
@Service({ autoProvided: false })
export class BookingRepositoryFake
  implements Pick<BookingRepository, keyof BookingRepository>
{
  private items: readonly Booking[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setBookings(items: readonly Booking[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getBookings(): readonly Booking[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Booking>> {
    this.check();
    return selectBookings(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Booking[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Booking> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no booking ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: BookingDraft): Promise<Booking> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = bookingMother.build({ status: 'requested', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<BookingDraft>): Promise<Booking> {
    const before = await this.get(id);
    if (changes.status && !canBookingBecome(before, changes.status)) {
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

export function provideBookingRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    BookingRepositoryFake,
    { provide: BookingRepository, useExisting: BookingRepositoryFake },
  ]);
}
