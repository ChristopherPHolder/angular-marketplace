import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { UserRepository } from '@marketplace/entities/user/data-access';
import {
  User,
  UserDraft,
  canUserBecome,
  selectUsers,
} from '@marketplace/entities/user/model';
import { userMother } from './user.mother';

/**
 * Keeps people in memory and really lists, finds and changes them.
 * Tell it what there is with `setUsers()`.
 */
@Service({ autoProvided: false })
export class UserRepositoryFake
  implements Pick<UserRepository, keyof UserRepository>
{
  private items: readonly User[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setUsers(items: readonly User[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getUsers(): readonly User[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<User>> {
    this.check();
    return selectUsers(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly User[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<User> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no person ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: UserDraft): Promise<User> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = userMother.build({ status: 'active', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<UserDraft>): Promise<User> {
    const before = await this.get(id);
    if (changes.status && !canUserBecome(before, changes.status)) {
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

export function provideUserRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    UserRepositoryFake,
    { provide: UserRepository, useExisting: UserRepositoryFake },
  ]);
}
