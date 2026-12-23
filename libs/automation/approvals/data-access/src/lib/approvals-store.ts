import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { WorkflowsStore } from '@marketplace/automation/workflows/data-access';
import {
  ApiClient,
  ListRequest,
  Page,
  reloadOn,
} from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { NextStep } from '@marketplace/core/processes/util';
import { TaskLoader } from '@marketplace/entities/task/data-access';
import { Task } from '@marketplace/entities/task/model';
import {
  WorkflowLoader,
  WorkflowRepository,
} from '@marketplace/entities/workflow/data-access';
import {
  Workflow,
  WorkflowDraft,
  WorkflowStatus,
  nextWorkflowStatuses,
} from '@marketplace/entities/workflow/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<WorkflowStatus>[] = [
  { value: 'on', label: 'undefined' },
  { value: 'paused', label: 'Pause' },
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

/** Who has to say yes. */
@Service()
export class ApprovalsStore {
  private readonly workflowsLoader = inject(WorkflowLoader);
  private readonly tasksLoader = inject(TaskLoader);
  private readonly repository = inject(WorkflowRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly workflowsStore = inject(WorkflowsStore);
  private readonly version = signal(0);

  /** Workflows, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Workflow> | undefined> {
    const found = this.workflowsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Workflow | undefined> {
    return this.workflowsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'draft' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(workflow: Workflow): readonly NextStep<WorkflowStatus>[] {
    const next = nextWorkflowStatuses(workflow);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(workflow: Workflow, status: WorkflowStatus): Promise<Workflow> {
    const moved = await this.repository.change(workflow.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: WorkflowDraft): Promise<Workflow> {
    const workflow = await this.repository.create(draft);
    this.refresh();
    return workflow;
  }

  async change(id: string, changes: Partial<WorkflowDraft>): Promise<Workflow> {
    const workflow = await this.repository.change(id, changes);
    this.refresh();
    return workflow;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  tasks(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Task> | undefined> {
    return this.tasksLoader.list(request);
  }

  task(id: () => string | undefined): ResourceRef<Task | undefined> {
    return this.tasksLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `approval-chain-editor`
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
        kind: `automation/approvals/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
