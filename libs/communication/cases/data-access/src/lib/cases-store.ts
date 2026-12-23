import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { HelpStore } from '@marketplace/communication/help/data-access';
import { ListRequest, Page, reloadOn } from '@marketplace/core/api/util';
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

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<CaseStatus>[] = [
  { value: 'solved', label: 'Mark as solved' },
  { value: 'open', label: 'Open again' },
];

/** When somebody needs a person. */
@Service()
export class CasesStore {
  private readonly casesLoader = inject(CaseLoader);
  private readonly repository = inject(CaseRepository);
  private readonly notifications = inject(Notifications);
  private readonly help = inject(HelpStore);
  private readonly version = signal(0);

  /** Cases, a page at a time. Loads again when something changed here, or when others say so, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Case> | undefined> {
    const found = this.casesLoader.list(request);
    return reloadOn(found, () => {
      this.version();
      this.notifications.about('case.answered')();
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
    const created = await this.repository.create(draft);
    this.notifications.push({
      topic: 'case.opened',
      text: 'New case: {what}',
      values: { what: created.subject },
    });
    this.refresh();
    return created;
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
    this.help.refresh();
  }
}
