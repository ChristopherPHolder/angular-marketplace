import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { ApiRequestRepository } from '@marketplace/entities/api-request/data-access';
import {
  ApiRequest,
  ApiRequestDraft,
  selectApiRequests,
} from '@marketplace/entities/api-request/model';
import { apiRequestMother } from './api-request.mother';

/**
 * Keeps requests in memory and really lists, finds and changes them.
 * Tell it what there is with `setApiRequests()`.
 */
@Service({ autoProvided: false })
export class ApiRequestRepositoryFake
  implements Pick<ApiRequestRepository, keyof ApiRequestRepository>
{
  private items: readonly ApiRequest[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setApiRequests(items: readonly ApiRequest[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getApiRequests(): readonly ApiRequest[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<ApiRequest>> {
    this.check();
    return selectApiRequests(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly ApiRequest[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<ApiRequest> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no request ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: ApiRequestDraft): Promise<ApiRequest> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = apiRequestMother.build({ ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(
    id: string,
    changes: Partial<ApiRequestDraft>,
  ): Promise<ApiRequest> {
    const before = await this.get(id);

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

export function provideApiRequestRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    ApiRequestRepositoryFake,
    { provide: ApiRequestRepository, useExisting: ApiRequestRepositoryFake },
  ]);
}
