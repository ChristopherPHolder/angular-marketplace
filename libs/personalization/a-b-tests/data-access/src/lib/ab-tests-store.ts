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
  ExperimentLoader,
  ExperimentRepository,
} from '@marketplace/entities/experiment/data-access';
import {
  Experiment,
  ExperimentDraft,
  ExperimentStatus,
  nextExperimentStatuses,
} from '@marketplace/entities/experiment/model';
import { MetricLoader } from '@marketplace/entities/metric/data-access';
import { Metric } from '@marketplace/entities/metric/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<ExperimentStatus>[] = [
  { value: 'running', label: 'Start' },
  { value: 'paused', label: 'Pause' },
  { value: 'finished', label: 'Finish' },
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

/** Trying two ways and keeping the better. */
@Service()
export class ABTestsStore {
  private readonly experimentsLoader = inject(ExperimentLoader);
  private readonly metricsLoader = inject(MetricLoader);
  private readonly repository = inject(ExperimentRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Experiments, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Experiment> | undefined> {
    const found = this.experimentsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Experiment | undefined> {
    return this.experimentsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'draft' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(experiment: Experiment): readonly NextStep<ExperimentStatus>[] {
    const next = nextExperimentStatuses(experiment);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(
    experiment: Experiment,
    status: ExperimentStatus,
  ): Promise<Experiment> {
    const moved = await this.repository.change(experiment.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: ExperimentDraft): Promise<Experiment> {
    const experiment = await this.repository.create(draft);
    this.refresh();
    return experiment;
  }

  async change(
    id: string,
    changes: Partial<ExperimentDraft>,
  ): Promise<Experiment> {
    const experiment = await this.repository.change(id, changes);
    this.refresh();
    return experiment;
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
   * @param what the form, such as `stop-a-test-early`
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
        kind: `personalization/a-b-tests/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
