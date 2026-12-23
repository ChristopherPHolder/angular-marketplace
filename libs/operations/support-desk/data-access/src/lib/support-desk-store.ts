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
import { Notifications } from '@marketplace/core/notifications/util';
import { NextStep } from '@marketplace/core/processes/util';
import {
  CaseLoader,
  CaseRepository,
} from '@marketplace/entities/case/data-access';
import {
  Case,
  CaseDraft,
  CaseStatus,
  nextCaseStatuses,
} from '@marketplace/entities/case/model';
import { ConversationLoader } from '@marketplace/entities/conversation/data-access';
import { Conversation } from '@marketplace/entities/conversation/model';
import { PeopleStore } from '@marketplace/operations/people/data-access';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<CaseStatus>[] = [
  { value: 'open', label: 'Open again' },
  { value: 'waiting', label: 'Wait for an answer' },
  { value: 'solved', label: 'Mark as solved' },
  { value: 'closed', label: 'Close', isFinal: true },
];

/** Helping people. */
@Service()
export class SupportDeskStore {
  private readonly casesLoader = inject(CaseLoader);
  private readonly conversationsLoader = inject(ConversationLoader);
  private readonly repository = inject(CaseRepository);
  private readonly notifications = inject(Notifications);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly people = inject(PeopleStore);
  private readonly version = signal(0);

  /** Cases, a page at a time. Loads again when something changed here, or when others say so, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Case> | undefined> {
    const found = this.casesLoader.list(request);
    return reloadOn(found, () => {
      this.version();
      this.notifications.about('case.opened')();
    });
  }

  one(id: () => string | undefined): ResourceRef<Case | undefined> {
    return this.casesLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'new' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(supportCase: Case): readonly NextStep<CaseStatus>[] {
    const next = nextCaseStatuses(supportCase);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(supportCase: Case, status: CaseStatus): Promise<Case> {
    const moved = await this.repository.change(supportCase.id, { status });
    this.refresh();
    return moved;
  }

  async open(draft: CaseDraft): Promise<Case> {
    const supportCase = await this.repository.create(draft);
    this.refresh();
    return supportCase;
  }

  async change(id: string, changes: Partial<CaseDraft>): Promise<Case> {
    const supportCase = await this.repository.change(id, changes);
    this.refresh();
    return supportCase;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
    this.people.refresh();
  }

  conversations(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Conversation> | undefined> {
    return this.conversationsLoader.list(request);
  }

  conversation(
    id: () => string | undefined,
  ): ResourceRef<Conversation | undefined> {
    return this.conversationsLoader.one(id);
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
    return `markets/${market}/settings/operations/support-desk/${page}`;
  }
}
