import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { WorkflowsStore } from '@marketplace/automation/workflows/data-access';
import { ListRequest, Page, reloadOn } from '@marketplace/core/api/util';
import {
  WorkflowLoader,
  WorkflowRepository,
} from '@marketplace/entities/workflow/data-access';
import { Workflow, WorkflowDraft } from '@marketplace/entities/workflow/model';

/** What runs on its own, and what it saves. */
@Service()
export class HomeStore {
  private readonly workflowsLoader = inject(WorkflowLoader);
  private readonly repository = inject(WorkflowRepository);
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
}
