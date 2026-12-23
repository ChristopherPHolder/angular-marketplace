import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { ApiKeyRepository } from '@marketplace/entities/api-key/data-access';
import {
  ApiKey,
  ApiKeyDraft,
  canApiKeyBecome,
  selectApiKeys,
} from '@marketplace/entities/api-key/model';
import { apiKeyMother } from './api-key.mother';

/**
 * Keeps api keys in memory and really lists, finds and changes them.
 * Tell it what there is with `setApiKeys()`.
 */
@Service({ autoProvided: false })
export class ApiKeyRepositoryFake
  implements Pick<ApiKeyRepository, keyof ApiKeyRepository>
{
  private items: readonly ApiKey[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setApiKeys(items: readonly ApiKey[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getApiKeys(): readonly ApiKey[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<ApiKey>> {
    this.check();
    return selectApiKeys(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly ApiKey[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<ApiKey> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no api key ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: ApiKeyDraft): Promise<ApiKey> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = apiKeyMother.build({ status: 'active', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<ApiKeyDraft>): Promise<ApiKey> {
    const before = await this.get(id);
    if (changes.status && !canApiKeyBecome(before, changes.status)) {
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

export function provideApiKeyRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    ApiKeyRepositoryFake,
    { provide: ApiKeyRepository, useExisting: ApiKeyRepositoryFake },
  ]);
}
