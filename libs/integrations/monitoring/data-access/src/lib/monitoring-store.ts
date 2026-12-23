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
  IncidentLoader,
  IncidentRepository,
} from '@marketplace/entities/incident/data-access';
import {
  Incident,
  IncidentDraft,
  IncidentStatus,
  nextIncidentStatuses,
} from '@marketplace/entities/incident/model';
import { MetricLoader } from '@marketplace/entities/metric/data-access';
import { Metric } from '@marketplace/entities/metric/model';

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

/** Alerts about integrations. */
@Service()
export class MonitoringStore {
  private readonly incidentsLoader = inject(IncidentLoader);
  private readonly metricsLoader = inject(MetricLoader);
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

  metrics(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Metric> | undefined> {
    return this.metricsLoader.list(request);
  }

  metric(id: () => string | undefined): ResourceRef<Metric | undefined> {
    return this.metricsLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `silence-an-alert`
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
        kind: `integrations/monitoring/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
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
    return `markets/${market}/settings/integrations/monitoring/${page}`;
  }
}
