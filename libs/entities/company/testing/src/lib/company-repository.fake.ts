import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { CompanyRepository } from '@marketplace/entities/company/data-access';
import {
  Company,
  CompanyDraft,
  canCompanyBecome,
  selectCompanies,
} from '@marketplace/entities/company/model';
import { companyMother } from './company.mother';

/**
 * Keeps companies in memory and really lists, finds and changes them.
 * Tell it what there is with `setCompanies()`.
 */
@Service({ autoProvided: false })
export class CompanyRepositoryFake
  implements Pick<CompanyRepository, keyof CompanyRepository>
{
  private items: readonly Company[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setCompanies(items: readonly Company[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getCompanies(): readonly Company[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Company>> {
    this.check();
    return selectCompanies(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Company[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Company> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no company ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: CompanyDraft): Promise<Company> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = companyMother.build({ status: 'prospect', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<CompanyDraft>): Promise<Company> {
    const before = await this.get(id);
    if (changes.status && !canCompanyBecome(before, changes.status)) {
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

export function provideCompanyRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    CompanyRepositoryFake,
    { provide: CompanyRepository, useExisting: CompanyRepositoryFake },
  ]);
}
