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
import { SourceConnectionLoader } from '@marketplace/entities/source-connection/data-access';
import { SourceConnection } from '@marketplace/entities/source-connection/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<BusinessRuleStatus>[] = [
  { value: 'testing', label: 'Try it out' },
  { value: 'live', label: 'Put it online' },
  { value: 'off', label: 'Switch off' },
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

/** Which of their fields is which of ours. */
@Service()
export class FieldMappingsStore {
  private readonly businessRulesLoader = inject(BusinessRuleLoader);
  private readonly sourceConnectionsLoader = inject(SourceConnectionLoader);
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

  sourceConnections(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<SourceConnection> | undefined> {
    return this.sourceConnectionsLoader.list(request);
  }

  sourceConnection(
    id: () => string | undefined,
  ): ResourceRef<SourceConnection | undefined> {
    return this.sourceConnectionsLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `map-two-systems`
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
        kind: `integrations/field-mappings/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
