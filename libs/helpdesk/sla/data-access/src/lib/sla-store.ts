import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  resource,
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
import { CaseLoader } from '@marketplace/entities/case/data-access';
import { Case } from '@marketplace/entities/case/model';
import {
  PolicyLoader,
  PolicyRepository,
} from '@marketplace/entities/policy/data-access';
import {
  Policy,
  PolicyDraft,
  PolicyStatus,
  nextPolicyStatuses,
} from '@marketplace/entities/policy/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<PolicyStatus>[] = [
  { value: 'published', label: 'Publish' },
  { value: 'retired', label: 'Retire' },
];

/** How quickly customers hear from us. */
@Service()
export class SlaStore {
  private readonly policiesLoader = inject(PolicyLoader);
  private readonly casesLoader = inject(CaseLoader);
  private readonly repository = inject(PolicyRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Policies, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Policy> | undefined> {
    const found = this.policiesLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Policy | undefined> {
    return this.policiesLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'draft' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(policy: Policy): readonly NextStep<PolicyStatus>[] {
    const next = nextPolicyStatuses(policy);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(policy: Policy, status: PolicyStatus): Promise<Policy> {
    const moved = await this.repository.change(policy.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: PolicyDraft): Promise<Policy> {
    const policy = await this.repository.create(draft);
    this.refresh();
    return policy;
  }

  async change(id: string, changes: Partial<PolicyDraft>): Promise<Policy> {
    const policy = await this.repository.change(id, changes);
    this.refresh();
    return policy;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  cases(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Case> | undefined> {
    return this.casesLoader.list(request);
  }

  supportCase(id: () => string | undefined): ResourceRef<Case | undefined> {
    return this.casesLoader.one(id);
  }

  /** What was kept for a page. An empty object when nobody changed anything. */
  settings(
    page: string,
  ): ResourceRef<Readonly<Record<string, unknown>> | undefined> {
    const path = this.settingsPath(page);
    return resource({
      id: path,
      loader: () => this.api.get<Readonly<Record<string, unknown>>>(path),
    });
  }

  async keep(
    page: string,
    values: Readonly<Record<string, unknown>>,
  ): Promise<void> {
    await this.api.put(this.settingsPath(page), values);
  }

  private settingsPath(page: string): string {
    const { market } = this.market.configuration();
    return `markets/${market}/settings/helpdesk/sla/${page}`;
  }
}
