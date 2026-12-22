import { Service, inject } from '@angular/core';
import { ApiClient, ApiError } from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { Workflow, readWorkflow } from '@marketplace/entities/workflow/model';

/**
 * What only the server may do with a workflow: make a draft count, and start
 * it. It checks everything again, and who asks.
 */
@Service()
export class WorkflowsApi {
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);

  /** From now on this is what runs. The note is for whoever looks back later. */
  async publish(id: string, note: string): Promise<Workflow> {
    const answer = await this.api.post<unknown>(`${this.path(id)}/publish`, {
      note,
    });
    const workflow = readWorkflow(answer);
    if (!workflow) throw new ApiError(502, 'The answer made no sense');
    return workflow;
  }

  /** @returns the id of the run */
  async start(id: string): Promise<string> {
    const run = await this.api.post<{ readonly id: string }>(
      `${this.path(id)}/start`,
    );
    return run.id;
  }

  private path(id: string): string {
    const { market } = this.market.configuration();
    return `markets/${market}/areas/automation/workflows/${encodeURIComponent(id)}`;
  }
}
