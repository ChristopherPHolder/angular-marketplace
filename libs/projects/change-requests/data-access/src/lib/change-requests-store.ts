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
  FormLoader,
  FormRepository,
} from '@marketplace/entities/form/data-access';
import {
  Form,
  FormDraft,
  FormStatus,
  nextFormStatuses,
} from '@marketplace/entities/form/model';
import { ProjectLoader } from '@marketplace/entities/project/data-access';
import { Project } from '@marketplace/entities/project/model';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<FormStatus>[] = [
  { value: 'open', label: 'Open again' },
  { value: 'closed', label: 'Close', isFinal: true },
  { value: 'archived', label: 'Archive' },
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

/** Asking to change what was agreed. */
@Service()
export class ChangeRequestsStore {
  private readonly formsLoader = inject(FormLoader);
  private readonly projectsLoader = inject(ProjectLoader);
  private readonly repository = inject(FormRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** Forms, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Form> | undefined> {
    const found = this.formsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Form | undefined> {
    return this.formsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'draft' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(form: Form): readonly NextStep<FormStatus>[] {
    const next = nextFormStatuses(form);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(form: Form, status: FormStatus): Promise<Form> {
    const moved = await this.repository.change(form.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: FormDraft): Promise<Form> {
    const form = await this.repository.create(draft);
    this.refresh();
    return form;
  }

  async change(id: string, changes: Partial<FormDraft>): Promise<Form> {
    const form = await this.repository.change(id, changes);
    this.refresh();
    return form;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.version.update((version) => version + 1);
  }

  projects(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Project> | undefined> {
    return this.projectsLoader.list(request);
  }

  project(id: () => string | undefined): ResourceRef<Project | undefined> {
    return this.projectsLoader.one(id);
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `request-a-change`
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
        kind: `projects/change-requests/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
