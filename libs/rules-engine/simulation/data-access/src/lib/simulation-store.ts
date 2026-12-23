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
import { BusinessRuleLoader } from '@marketplace/entities/business-rule/data-access';
import { BusinessRule } from '@marketplace/entities/business-rule/model';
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

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<ExperimentStatus>[] = [
  { value: 'running', label: 'Start' },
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

/** Trying a change on old data before real people meet it. */
@Service()
export class SimulationStore {
  private readonly experimentsLoader = inject(ExperimentLoader);
  private readonly businessRulesLoader = inject(BusinessRuleLoader);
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

  businessRules(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<BusinessRule> | undefined> {
    return this.businessRulesLoader.list(request);
  }

  businessRule(
    id: () => string | undefined,
  ): ResourceRef<BusinessRule | undefined> {
    return this.businessRulesLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `run-a-simulation`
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
        kind: `rules-engine/simulation/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
