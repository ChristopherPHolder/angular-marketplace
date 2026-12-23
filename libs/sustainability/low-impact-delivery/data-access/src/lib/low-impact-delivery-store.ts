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
import {
  BusinessRuleLoader,
  BusinessRuleRepository,
} from '@marketplace/entities/business-rule/data-access';
import {
  BusinessRule,
  BusinessRuleDraft,
  BusinessRuleStatus,
  nextBusinessRuleStatuses,
} from '@marketplace/entities/business-rule/model';
import { CarrierLoader } from '@marketplace/entities/carrier/data-access';
import { Carrier } from '@marketplace/entities/carrier/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<BusinessRuleStatus>[] = [
  { value: 'live', label: 'Put it online' },
  { value: 'off', label: 'Switch off' },
];

/** Delivery choices that are easier on the air. */
@Service()
export class LowImpactDeliveryStore {
  private readonly businessRulesLoader = inject(BusinessRuleLoader);
  private readonly carriersLoader = inject(CarrierLoader);
  private readonly repository = inject(BusinessRuleRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Rules, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<BusinessRule> | undefined> {
    const found = this.businessRulesLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<BusinessRule | undefined> {
    return this.businessRulesLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'draft' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(businessRule: BusinessRule): readonly NextStep<BusinessRuleStatus>[] {
    const next = nextBusinessRuleStatuses(businessRule);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(
    businessRule: BusinessRule,
    status: BusinessRuleStatus,
  ): Promise<BusinessRule> {
    const moved = await this.repository.change(businessRule.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: BusinessRuleDraft): Promise<BusinessRule> {
    const businessRule = await this.repository.create(draft);
    this.refresh();
    return businessRule;
  }

  async change(
    id: string,
    changes: Partial<BusinessRuleDraft>,
  ): Promise<BusinessRule> {
    const businessRule = await this.repository.change(id, changes);
    this.refresh();
    return businessRule;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  carriers(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Carrier> | undefined> {
    return this.carriersLoader.list(request);
  }

  carrier(id: () => string | undefined): ResourceRef<Carrier | undefined> {
    return this.carriersLoader.one(id);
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
    return `markets/${market}/settings/sustainability/low-impact-delivery/${page}`;
  }
}
