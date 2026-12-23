import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { WorkflowRepository } from '@marketplace/entities/workflow/data-access';
import {
  Workflow,
  WorkflowDraft,
  canWorkflowBecome,
  selectWorkflows,
} from '@marketplace/entities/workflow/model';
import { workflowMother } from './workflow.mother';

/**
 * Keeps workflows in memory and really lists, finds and changes them.
 * Tell it what there is with `setWorkflows()`.
 */
@Service({ autoProvided: false })
export class WorkflowRepositoryFake
  implements Pick<WorkflowRepository, keyof WorkflowRepository>
{
  private items: readonly Workflow[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setWorkflows(items: readonly Workflow[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getWorkflows(): readonly Workflow[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Workflow>> {
    this.check();
    return selectWorkflows(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Workflow[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Workflow> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no workflow ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: WorkflowDraft): Promise<Workflow> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = workflowMother.build({ status: 'draft', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<WorkflowDraft>): Promise<Workflow> {
    const before = await this.get(id);
    if (changes.status && !canWorkflowBecome(before, changes.status)) {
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

export function provideWorkflowRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    WorkflowRepositoryFake,
    { provide: WorkflowRepository, useExisting: WorkflowRepositoryFake },
  ]);
}
