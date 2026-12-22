import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { MarketRepository } from '@marketplace/entities/market/data-access';
import {
  Market,
  MarketDraft,
  canMarketBecome,
  selectMarkets,
} from '@marketplace/entities/market/model';
import { marketMother } from './market.mother';

/**
 * Keeps markets in memory and really lists, finds and changes them.
 * Tell it what there is with `setMarkets()`.
 */
@Service({ autoProvided: false })
export class MarketRepositoryFake
  implements Pick<MarketRepository, keyof MarketRepository>
{
  private items: readonly Market[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setMarkets(items: readonly Market[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getMarkets(): readonly Market[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Market>> {
    this.check();
    return selectMarkets(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Market[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Market> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no market ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: MarketDraft): Promise<Market> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = marketMother.build({ status: 'draft', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<MarketDraft>): Promise<Market> {
    const before = await this.get(id);
    if (changes.status && !canMarketBecome(before, changes.status)) {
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

export function provideMarketRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    MarketRepositoryFake,
    { provide: MarketRepository, useExisting: MarketRepositoryFake },
  ]);
}
