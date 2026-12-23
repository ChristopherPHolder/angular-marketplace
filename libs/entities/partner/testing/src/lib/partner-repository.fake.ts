import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { PartnerRepository } from '@marketplace/entities/partner/data-access';
import {
  Partner,
  PartnerDraft,
  canPartnerBecome,
  selectPartners,
} from '@marketplace/entities/partner/model';
import { partnerMother } from './partner.mother';

/**
 * Keeps partners in memory and really lists, finds and changes them.
 * Tell it what there is with `setPartners()`.
 */
@Service({ autoProvided: false })
export class PartnerRepositoryFake
  implements Pick<PartnerRepository, keyof PartnerRepository>
{
  private items: readonly Partner[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setPartners(items: readonly Partner[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getPartners(): readonly Partner[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Partner>> {
    this.check();
    return selectPartners(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Partner[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Partner> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no partner ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: PartnerDraft): Promise<Partner> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = partnerMother.build({ status: 'applied', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<PartnerDraft>): Promise<Partner> {
    const before = await this.get(id);
    if (changes.status && !canPartnerBecome(before, changes.status)) {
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

export function providePartnerRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    PartnerRepositoryFake,
    { provide: PartnerRepository, useExisting: PartnerRepositoryFake },
  ]);
}
