import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { ConsignmentRepository } from '@marketplace/entities/consignment/data-access';
import {
  Consignment,
  ConsignmentDraft,
  canConsignmentBecome,
  selectConsignments,
} from '@marketplace/entities/consignment/model';
import { consignmentMother } from './consignment.mother';

/**
 * Keeps consignments in memory and really lists, finds and changes them.
 * Tell it what there is with `setConsignments()`.
 */
@Service({ autoProvided: false })
export class ConsignmentRepositoryFake
  implements Pick<ConsignmentRepository, keyof ConsignmentRepository>
{
  private items: readonly Consignment[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setConsignments(items: readonly Consignment[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getConsignments(): readonly Consignment[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Consignment>> {
    this.check();
    return selectConsignments(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Consignment[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Consignment> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no consignment ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: ConsignmentDraft): Promise<Consignment> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = consignmentMother.build({
      status: 'offered',
      ...draft,
      id,
    });
    this.items = [created, ...this.items];
    return created;
  }

  async change(
    id: string,
    changes: Partial<ConsignmentDraft>,
  ): Promise<Consignment> {
    const before = await this.get(id);
    if (changes.status && !canConsignmentBecome(before, changes.status)) {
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

export function provideConsignmentRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    ConsignmentRepositoryFake,
    { provide: ConsignmentRepository, useExisting: ConsignmentRepositoryFake },
  ]);
}
