import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { ClaimRepository } from '@marketplace/entities/claim/data-access';
import {
  Claim,
  ClaimDraft,
  canClaimBecome,
  selectClaims,
} from '@marketplace/entities/claim/model';
import { claimMother } from './claim.mother';

/**
 * Keeps claims in memory and really lists, finds and changes them.
 * Tell it what there is with `setClaims()`.
 */
@Service({ autoProvided: false })
export class ClaimRepositoryFake
  implements Pick<ClaimRepository, keyof ClaimRepository>
{
  private items: readonly Claim[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setClaims(items: readonly Claim[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getClaims(): readonly Claim[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Claim>> {
    this.check();
    return selectClaims(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Claim[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Claim> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no claim ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: ClaimDraft): Promise<Claim> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = claimMother.build({ status: 'open', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<ClaimDraft>): Promise<Claim> {
    const before = await this.get(id);
    if (changes.status && !canClaimBecome(before, changes.status)) {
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

export function provideClaimRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    ClaimRepositoryFake,
    { provide: ClaimRepository, useExisting: ClaimRepositoryFake },
  ]);
}
