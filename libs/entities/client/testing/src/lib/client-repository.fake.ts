import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { ClientRepository } from '@marketplace/entities/client/data-access';
import {
  Client,
  ClientDraft,
  canClientBecome,
  selectClients,
} from '@marketplace/entities/client/model';
import { clientMother } from './client.mother';

/**
 * Keeps clients in memory and really lists, finds and changes them.
 * Tell it what there is with `setClients()`.
 */
@Service({ autoProvided: false })
export class ClientRepositoryFake
  implements Pick<ClientRepository, keyof ClientRepository>
{
  private items: readonly Client[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setClients(items: readonly Client[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getClients(): readonly Client[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Client>> {
    this.check();
    return selectClients(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Client[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Client> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no client ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: ClientDraft): Promise<Client> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = clientMother.build({ status: 'trial', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<ClientDraft>): Promise<Client> {
    const before = await this.get(id);
    if (changes.status && !canClientBecome(before, changes.status)) {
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

export function provideClientRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    ClientRepositoryFake,
    { provide: ClientRepository, useExisting: ClientRepositoryFake },
  ]);
}
