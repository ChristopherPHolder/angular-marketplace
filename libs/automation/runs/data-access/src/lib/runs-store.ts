import { DestroyRef, ResourceRef, Service, inject } from '@angular/core';
import type { ListRequest, Page } from '@marketplace/core/api/util';
import { WorkflowLoader } from '@marketplace/entities/workflow/data-access';
import type { Workflow } from '@marketplace/entities/workflow/model';
import { WorkflowRunLoader } from '@marketplace/entities/workflow-run/data-access';
import type { WorkflowRun } from '@marketplace/entities/workflow-run/model';
import { RunsApi } from './runs-api';

/** What workflows did, and what became of it. */
@Service()
export class RunsStore {
  private readonly loader = inject(WorkflowRunLoader);
  private readonly workflows = inject(WorkflowLoader);
  private readonly api = inject(RunsApi);
  private readonly shown = new Set<ResourceRef<unknown>>();

  list(request: () => ListRequest): ResourceRef<Page<WorkflowRun> | undefined> {
    return this.follow(this.loader.list(request));
  }

  one(id: () => string | undefined): ResourceRef<WorkflowRun | undefined> {
    return this.follow(this.loader.one(id));
  }

  /** The workflow a run belongs to, with all the versions it ever had. */
  workflowOf(id: () => string | undefined): ResourceRef<Workflow | undefined> {
    return this.workflows.one(id);
  }

  /** Goes on with the step that failed. Nothing before it happens twice. */
  async retry({ id }: WorkflowRun): Promise<void> {
    await this.api.retry(id);
    this.reload();
  }

  async stop({ id }: WorkflowRun): Promise<void> {
    await this.api.stop(id);
    this.reload();
  }

  private follow<Value>(runs: ResourceRef<Value>): ResourceRef<Value> {
    this.shown.add(runs);
    inject(DestroyRef).onDestroy(() => this.shown.delete(runs));
    return runs;
  }

  private reload(): void {
    for (const runs of this.shown) runs.reload();
  }
}
