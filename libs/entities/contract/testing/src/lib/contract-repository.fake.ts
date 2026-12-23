import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { ContractRepository } from '@marketplace/entities/contract/data-access';
import {
  Contract,
  ContractDraft,
  canContractBecome,
  selectContracts,
} from '@marketplace/entities/contract/model';
import { contractMother } from './contract.mother';

/**
 * Keeps contracts in memory and really lists, finds and changes them.
 * Tell it what there is with `setContracts()`.
 */
@Service({ autoProvided: false })
export class ContractRepositoryFake
  implements Pick<ContractRepository, keyof ContractRepository>
{
  private items: readonly Contract[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setContracts(items: readonly Contract[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getContracts(): readonly Contract[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Contract>> {
    this.check();
    return selectContracts(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Contract[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Contract> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no contract ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: ContractDraft): Promise<Contract> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = contractMother.build({ status: 'draft', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<ContractDraft>): Promise<Contract> {
    const before = await this.get(id);
    if (changes.status && !canContractBecome(before, changes.status)) {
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

export function provideContractRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    ContractRepositoryFake,
    { provide: ContractRepository, useExisting: ContractRepositoryFake },
  ]);
}
