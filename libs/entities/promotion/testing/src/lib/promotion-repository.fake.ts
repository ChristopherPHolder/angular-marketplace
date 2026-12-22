import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { PromotionRepository } from '@marketplace/entities/promotion/data-access';
import {
  Promotion,
  PromotionDraft,
  canPromotionBecome,
  selectPromotions,
} from '@marketplace/entities/promotion/model';
import { promotionMother } from './promotion.mother';

/**
 * Keeps promotions in memory and really lists, finds and changes them.
 * Tell it what there is with `setPromotions()`.
 */
@Service({ autoProvided: false })
export class PromotionRepositoryFake
  implements Pick<PromotionRepository, keyof PromotionRepository>
{
  private items: readonly Promotion[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setPromotions(items: readonly Promotion[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getPromotions(): readonly Promotion[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Promotion>> {
    this.check();
    return selectPromotions(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Promotion[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Promotion> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no promotion ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: PromotionDraft): Promise<Promotion> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = promotionMother.build({ status: 'draft', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(
    id: string,
    changes: Partial<PromotionDraft>,
  ): Promise<Promotion> {
    const before = await this.get(id);
    if (changes.status && !canPromotionBecome(before, changes.status)) {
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

export function providePromotionRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    PromotionRepositoryFake,
    { provide: PromotionRepository, useExisting: PromotionRepositoryFake },
  ]);
}
