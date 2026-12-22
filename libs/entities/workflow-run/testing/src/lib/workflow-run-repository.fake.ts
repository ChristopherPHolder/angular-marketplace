import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { WorkflowRunRepository } from '@marketplace/entities/workflow-run/data-access';
import {
  WorkflowRun,
  WorkflowRunDraft,
  canWorkflowRunBecome,
  selectWorkflowRuns,
} from '@marketplace/entities/workflow-run/model';
import { workflowRunMother } from './workflow-run.mother';

/**
 * Keeps runs in memory and really lists, finds and changes them.
 * Tell it what there is with `setWorkflowRuns()`.
 */
@Service({ autoProvided: false })
export class WorkflowRunRepositoryFake
  implements Pick<WorkflowRunRepository, keyof WorkflowRunRepository>
{
  private items: readonly WorkflowRun[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setWorkflowRuns(items: readonly WorkflowRun[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getWorkflowRuns(): readonly WorkflowRun[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<WorkflowRun>> {
    this.check();
    return selectWorkflowRuns(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly WorkflowRun[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<WorkflowRun> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no run ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: WorkflowRunDraft): Promise<WorkflowRun> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = workflowRunMother.build({
      status: 'running',
      ...draft,
      id,
    });
    this.items = [created, ...this.items];
    return created;
  }

  async change(
    id: string,
    changes: Partial<WorkflowRunDraft>,
  ): Promise<WorkflowRun> {
    const before = await this.get(id);
    if (changes.status && !canWorkflowRunBecome(before, changes.status)) {
      throw new ApiError(
        409,
        `${before.status} can't become ${changes.status}`,
      );
    }
    const after = { ...before, ...changes };
    this.items = this.items.map((one) => (one.id === id ? after : one));
    return after;
  }

  async remove(id: string): Promise<void> {
    await this.get(id);
    this.items = this.items.filter((one) => one.id !== id);
  }

  private check(): void {
    if (this.problem) throw this.problem;
  }
}

export function provideWorkflowRunRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    WorkflowRunRepositoryFake,
    { provide: WorkflowRunRepository, useExisting: WorkflowRunRepositoryFake },
  ]);
}
