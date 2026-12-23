import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { RateCardRepository } from '@marketplace/entities/rate-card/data-access';
import {
  RateCard,
  RateCardDraft,
  canRateCardBecome,
  selectRateCards,
} from '@marketplace/entities/rate-card/model';
import { rateCardMother } from './rate-card.mother';

/**
 * Keeps rate cards in memory and really lists, finds and changes them.
 * Tell it what there is with `setRateCards()`.
 */
@Service({ autoProvided: false })
export class RateCardRepositoryFake
  implements Pick<RateCardRepository, keyof RateCardRepository>
{
  private items: readonly RateCard[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setRateCards(items: readonly RateCard[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getRateCards(): readonly RateCard[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<RateCard>> {
    this.check();
    return selectRateCards(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly RateCard[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<RateCard> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no rate card ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: RateCardDraft): Promise<RateCard> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = rateCardMother.build({ status: 'draft', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<RateCardDraft>): Promise<RateCard> {
    const before = await this.get(id);
    if (changes.status && !canRateCardBecome(before, changes.status)) {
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

export function provideRateCardRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    RateCardRepositoryFake,
    { provide: RateCardRepository, useExisting: RateCardRepositoryFake },
  ]);
}
