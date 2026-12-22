import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { QuoteRepository } from '@marketplace/entities/quote/data-access';
import {
  Quote,
  QuoteDraft,
  canQuoteBecome,
  selectQuotes,
} from '@marketplace/entities/quote/model';
import { quoteMother } from './quote.mother';

/**
 * Keeps quotes in memory and really lists, finds and changes them.
 * Tell it what there is with `setQuotes()`.
 */
@Service({ autoProvided: false })
export class QuoteRepositoryFake
  implements Pick<QuoteRepository, keyof QuoteRepository>
{
  private items: readonly Quote[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setQuotes(items: readonly Quote[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getQuotes(): readonly Quote[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Quote>> {
    this.check();
    return selectQuotes(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Quote[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Quote> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no quote ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: QuoteDraft): Promise<Quote> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = quoteMother.build({ status: 'requested', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<QuoteDraft>): Promise<Quote> {
    const before = await this.get(id);
    if (changes.status && !canQuoteBecome(before, changes.status)) {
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

export function provideQuoteRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    QuoteRepositoryFake,
    { provide: QuoteRepository, useExisting: QuoteRepositoryFake },
  ]);
}
