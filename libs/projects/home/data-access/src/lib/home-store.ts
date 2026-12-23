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
  ProjectLoader,
  ProjectRepository,
} from '@marketplace/entities/project/data-access';
import {
  Project,
  ProjectDraft,
  ProjectStatus,
  nextProjectStatuses,
} from '@marketplace/entities/project/model';
import { TaskLoader } from '@marketplace/entities/task/data-access';
import { Task } from '@marketplace/entities/task/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<ProjectStatus>[] = [
  { value: 'running', label: 'Start' },
  { value: 'paused', label: 'Pause' },
  { value: 'done', label: 'Mark as done' },
  { value: 'cancelled', label: 'Cancel', isFinal: true },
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

/** Every project, its state and its people. */
@Service()
export class HomeStore {
  private readonly projectsLoader = inject(ProjectLoader);
  private readonly tasksLoader = inject(TaskLoader);
  private readonly repository = inject(ProjectRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Projects, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Project> | undefined> {
    const found = this.projectsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Project | undefined> {
    return this.projectsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'planned' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(project: Project): readonly NextStep<ProjectStatus>[] {
    const next = nextProjectStatuses(project);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(project: Project, status: ProjectStatus): Promise<Project> {
    const moved = await this.repository.change(project.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: ProjectDraft): Promise<Project> {
    const project = await this.repository.create(draft);
    this.refresh();
    return project;
  }

  async change(id: string, changes: Partial<ProjectDraft>): Promise<Project> {
    const project = await this.repository.change(id, changes);
    this.refresh();
    return project;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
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
   * @param what the form, such as `archive-projects`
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
        kind: `projects/home/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
