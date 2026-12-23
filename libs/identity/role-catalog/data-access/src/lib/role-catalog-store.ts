import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import {
  ApiClient,
  ListRequest,
  Page,
  reloadOn,
} from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { NextStep } from '@marketplace/core/processes/util';
import { PolicyLoader } from '@marketplace/entities/policy/data-access';
import { Policy } from '@marketplace/entities/policy/model';
import {
  RoleLoader,
  RoleRepository,
} from '@marketplace/entities/role/data-access';
import {
  Role,
  RoleDraft,
  RoleStatus,
  nextRoleStatuses,
} from '@marketplace/entities/role/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<RoleStatus>[] = [
  { value: 'active', label: 'Make active' },
  { value: 'retired', label: 'Retire' },
];

/** What became of a form somebody sent. */
export interface SentForm {
  readonly id: string;
  readonly kind: string;
  readonly about?: string;
  readonly answers: Readonly<Record<string, unknown>>;
  readonly status: string;
  readonly sentAt: string;
}

/** The roles and what they allow. */
@Service()
export class RoleCatalogStore {
  private readonly rolesLoader = inject(RoleLoader);
  private readonly policiesLoader = inject(PolicyLoader);
  private readonly repository = inject(RoleRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Roles, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Role> | undefined> {
    const found = this.rolesLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Role | undefined> {
    return this.rolesLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'draft' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(role: Role): readonly NextStep<RoleStatus>[] {
    const next = nextRoleStatuses(role);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(role: Role, status: RoleStatus): Promise<Role> {
    const moved = await this.repository.change(role.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: RoleDraft): Promise<Role> {
    const role = await this.repository.create(draft);
    this.refresh();
    return role;
  }

  async change(id: string, changes: Partial<RoleDraft>): Promise<Role> {
    const role = await this.repository.change(id, changes);
    this.refresh();
    return role;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  policies(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Policy> | undefined> {
    return this.policiesLoader.list(request);
  }

  policy(id: () => string | undefined): ResourceRef<Policy | undefined> {
    return this.policiesLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `compare-two-roles`
   * @param about the id of what it is about, if anything
   */
  async send(
    what: string,
    answers: Readonly<Record<string, unknown>>,
    about?: string,
  ): Promise<SentForm> {
    const sent = await this.api.post<SentForm>(
      `markets/${this.market.configuration().market}/requests`,
      {
        kind: `identity/role-catalog/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
