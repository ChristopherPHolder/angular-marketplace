import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { RoleRepository } from '@marketplace/entities/role/data-access';
import {
  Role,
  RoleDraft,
  canRoleBecome,
  selectRoles,
} from '@marketplace/entities/role/model';
import { roleMother } from './role.mother';

/**
 * Keeps roles in memory and really lists, finds and changes them.
 * Tell it what there is with `setRoles()`.
 */
@Service({ autoProvided: false })
export class RoleRepositoryFake
  implements Pick<RoleRepository, keyof RoleRepository>
{
  private items: readonly Role[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setRoles(items: readonly Role[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getRoles(): readonly Role[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Role>> {
    this.check();
    return selectRoles(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Role[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Role> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no role ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: RoleDraft): Promise<Role> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = roleMother.build({ status: 'draft', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<RoleDraft>): Promise<Role> {
    const before = await this.get(id);
    if (changes.status && !canRoleBecome(before, changes.status)) {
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

export function provideRoleRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    RoleRepositoryFake,
    { provide: RoleRepository, useExisting: RoleRepositoryFake },
  ]);
}
