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
import { CaseLoader } from '@marketplace/entities/case/data-access';
import { Case } from '@marketplace/entities/case/model';
import {
  IncidentLoader,
  IncidentRepository,
} from '@marketplace/entities/incident/data-access';
import {
  Incident,
  IncidentDraft,
  IncidentStatus,
  nextIncidentStatuses,
} from '@marketplace/entities/incident/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<IncidentStatus>[] = [
  { value: 'working', label: 'Start work' },
  { value: 'resolved', label: 'Mark as resolved' },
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

/** One fault behind many tickets. */
@Service()
export class ProblemRecordsStore {
  private readonly incidentsLoader = inject(IncidentLoader);
  private readonly casesLoader = inject(CaseLoader);
  private readonly repository = inject(IncidentRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Incidents, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Incident> | undefined> {
    const found = this.incidentsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Incident | undefined> {
    return this.incidentsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'open' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(incident: Incident): readonly NextStep<IncidentStatus>[] {
    const next = nextIncidentStatuses(incident);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(incident: Incident, status: IncidentStatus): Promise<Incident> {
    const moved = await this.repository.change(incident.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: IncidentDraft): Promise<Incident> {
    const incident = await this.repository.create(draft);
    this.refresh();
    return incident;
  }

  async change(id: string, changes: Partial<IncidentDraft>): Promise<Incident> {
    const incident = await this.repository.change(id, changes);
    this.refresh();
    return incident;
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

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `link-tickets-to-a-problem`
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
        kind: `helpdesk/problem-records/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
