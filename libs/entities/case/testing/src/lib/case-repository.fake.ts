import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { CaseRepository } from '@marketplace/entities/case/data-access';
import {
  Case,
  CaseDraft,
  canCaseBecome,
  selectCases,
} from '@marketplace/entities/case/model';
import { caseMother } from './case.mother';

/**
 * Keeps cases in memory and really lists, finds and changes them.
 * Tell it what there is with `setCases()`.
 */
@Service({ autoProvided: false })
export class CaseRepositoryFake
  implements Pick<CaseRepository, keyof CaseRepository>
{
  private items: readonly Case[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setCases(items: readonly Case[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getCases(): readonly Case[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Case>> {
    this.check();
    return selectCases(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Case[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Case> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no case ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: CaseDraft): Promise<Case> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = caseMother.build({ status: 'new', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<CaseDraft>): Promise<Case> {
    const before = await this.get(id);
    if (changes.status && !canCaseBecome(before, changes.status)) {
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

export function provideCaseRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    CaseRepositoryFake,
    { provide: CaseRepository, useExisting: CaseRepositoryFake },
  ]);
}
