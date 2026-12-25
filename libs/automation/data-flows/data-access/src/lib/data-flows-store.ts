import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Workflow, WorkflowDraft } from '@marketplace/entities/workflow/model';
import {
  WorkflowLoader,
  WorkflowRepository,
} from '@marketplace/entities/workflow/data-access';
import { ConnectorsStore } from '@marketplace/automation/connectors/data-access';
import { SourceConnectionLoader } from '@marketplace/entities/source-connection/data-access';

/** Moving data from one place to another. */
@Service()
export class DataFlowsStore extends KindStore<Workflow, WorkflowDraft> {
  protected readonly domain = 'automation/data-flows';
  protected readonly loader = inject(WorkflowLoader);
  protected readonly repository = inject(WorkflowRepository);
  protected override readonly moves = ['on', 'paused'] as const;
  protected override readonly leavesTracesIn = [inject(ConnectorsStore)];
  readonly sourceConnections = moreOf(SourceConnectionLoader);
  readonly sourceConnection = oneOf(SourceConnectionLoader);
}
