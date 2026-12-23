import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { RequisitionRepository } from '@marketplace/entities/requisition/data-access';
import {
  Requisition,
  RequisitionDraft,
  canRequisitionBecome,
  selectRequisitions,
} from '@marketplace/entities/requisition/model';
import { requisitionMother } from './requisition.mother';

/**
 * Keeps requisitions in memory and really lists, finds and changes them.
 * Tell it what there is with `setRequisitions()`.
 */
@Service({ autoProvided: false })
export class RequisitionRepositoryFake
  implements Pick<RequisitionRepository, keyof RequisitionRepository>
{
  private items: readonly Requisition[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setRequisitions(items: readonly Requisition[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getRequisitions(): readonly Requisition[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Requisition>> {
    this.check();
    return selectRequisitions(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Requisition[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Requisition> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no requisition ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: RequisitionDraft): Promise<Requisition> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = requisitionMother.build({ status: 'draft', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(
    id: string,
    changes: Partial<RequisitionDraft>,
  ): Promise<Requisition> {
    const before = await this.get(id);
    if (changes.status && !canRequisitionBecome(before, changes.status)) {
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

export function provideRequisitionRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    RequisitionRepositoryFake,
    { provide: RequisitionRepository, useExisting: RequisitionRepositoryFake },
  ]);
}
