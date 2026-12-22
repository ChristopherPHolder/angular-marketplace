import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { PaymentRepository } from '@marketplace/entities/payment/data-access';
import {
  Payment,
  PaymentDraft,
  canPaymentBecome,
  selectPayments,
} from '@marketplace/entities/payment/model';
import { paymentMother } from './payment.mother';

/**
 * Keeps payments in memory and really lists, finds and changes them.
 * Tell it what there is with `setPayments()`.
 */
@Service({ autoProvided: false })
export class PaymentRepositoryFake
  implements Pick<PaymentRepository, keyof PaymentRepository>
{
  private items: readonly Payment[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setPayments(items: readonly Payment[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getPayments(): readonly Payment[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Payment>> {
    this.check();
    return selectPayments(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Payment[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Payment> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no payment ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: PaymentDraft): Promise<Payment> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = paymentMother.build({ status: 'pending', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<PaymentDraft>): Promise<Payment> {
    const before = await this.get(id);
    if (changes.status && !canPaymentBecome(before, changes.status)) {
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

export function providePaymentRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    PaymentRepositoryFake,
    { provide: PaymentRepository, useExisting: PaymentRepositoryFake },
  ]);
}
