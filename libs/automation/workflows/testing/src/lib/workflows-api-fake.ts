import { Service, inject } from '@angular/core';
import { ApiError } from '@marketplace/core/api/util';
import { WorkflowsApi } from '@marketplace/automation/workflows/data-access';
import type { Workflow } from '@marketplace/entities/workflow/model';
import { WorkflowRepositoryFake } from '@marketplace/entities/workflow/testing';

/** Publishes in memory, among the workflows of the `WorkflowRepositoryFake`. */
@Service({ autoProvided: false })
export class WorkflowsApiFake
  implements Pick<WorkflowsApi, keyof WorkflowsApi>
{
  private readonly repository = inject(WorkflowRepositoryFake);
  private status: number | undefined;
  /** The ids of what was started, the latest one last. */
  readonly started: string[] = [];

  /** From now on the server says no, until called without a status. */
  refuse(status?: number): void {
    this.status = status;
  }

  async publish(id: string, note: string): Promise<Workflow> {
    this.check();
    const workflow = await this.repository.get(id);
    const number = workflow.version + 1;
    const after: Workflow = {
      ...workflow,
      version: number,
      versions: [
        ...workflow.versions,
        {
          number,
          note,
          publishedById: 'demo:3',
          publishedByName: 'Noor Vale',
          publishedAt: '2026-03-09T12:00:00Z',
          definition: workflow.definition,
        },
      ],
    };
    return this.keep(after);
  }

  async takeOver(id: string): Promise<Workflow> {
    this.check();
    const workflow = await this.repository.get(id);
    return this.keep({
      ...workflow,
      ownerId: 'demo:3',
      ownerName: 'Noor Vale',
    });
  }

  async start(id: string): Promise<string> {
    this.check();
    this.started.push(id);
    return `demo:run-${this.started.length}`;
  }

  private keep(after: Workflow): Workflow {
    this.repository.setWorkflows(
      this.repository
        .getWorkflows()
        .map((one) => (one.id === after.id ? after : one)),
    );
    return after;
  }

  private check(): void {
    if (this.status) throw new ApiError(this.status, 'Refused on purpose');
  }
}
