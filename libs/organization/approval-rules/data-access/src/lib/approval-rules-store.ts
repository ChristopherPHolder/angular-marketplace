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
import {
  ApprovalRuleLoader,
  ApprovalRuleRepository,
} from '@marketplace/entities/approval-rule/data-access';
import {
  ApprovalRule,
  ApprovalRuleDraft,
} from '@marketplace/entities/approval-rule/model';
import { UserLoader } from '@marketplace/entities/user/data-access';
import { User } from '@marketplace/entities/user/model';

/** What became of a form somebody sent. */
export interface SentForm {
  readonly id: string;
  readonly kind: string;
  readonly about?: string;
  readonly answers: Readonly<Record<string, unknown>>;
  readonly status: string;
  readonly sentAt: string;
}

/** Who must agree before money is spent. */
@Service()
export class ApprovalRulesStore {
  private readonly approvalRulesLoader = inject(ApprovalRuleLoader);
  private readonly usersLoader = inject(UserLoader);
  private readonly repository = inject(ApprovalRuleRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Approval rules, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<ApprovalRule> | undefined> {
    const found = this.approvalRulesLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<ApprovalRule | undefined> {
    return this.approvalRulesLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'draft' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  async add(draft: ApprovalRuleDraft): Promise<ApprovalRule> {
    const approvalRule = await this.repository.create(draft);
    this.refresh();
    return approvalRule;
  }

  async change(
    id: string,
    changes: Partial<ApprovalRuleDraft>,
  ): Promise<ApprovalRule> {
    const approvalRule = await this.repository.change(id, changes);
    this.refresh();
    return approvalRule;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  users(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<User> | undefined> {
    return this.usersLoader.list(request);
  }

  user(id: () => string | undefined): ResourceRef<User | undefined> {
    return this.usersLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `test-an-approval-rule`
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
        kind: `organization/approval-rules/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
