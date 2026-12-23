import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { provideActionsFake } from '@marketplace/core/actions/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { LayoutRegistry } from '@marketplace/core/layout/util';
import { provideSignedInUser } from '@marketplace/core/session/testing';
import { provideTrackerFake } from '@marketplace/core/tracking/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { SourceConnection } from '@marketplace/entities/source-connection/model';
import {
  SourceConnectionRepositoryFake,
  provideSourceConnectionRepositoryFake,
  sourceConnectionMother,
} from '@marketplace/entities/source-connection/testing';
import { provideUserRepositoryFake } from '@marketplace/entities/user/testing';
import { Workflow } from '@marketplace/entities/workflow/model';
import {
  WorkflowRepositoryFake,
  provideWorkflowRepositoryFake,
  workflowMother,
} from '@marketplace/entities/workflow/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface DataFlowsSeed {
  readonly workflows?: readonly Workflow[];
  readonly sourceConnections?: readonly SourceConnection[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideDataFlowsFakes({ workflows: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(WorkflowRepositoryFake).refuse(500)`.
 */
export function provideDataFlowsFakes(
  seed: DataFlowsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'automation.data-flows.view',
        'automation.data-flows.manage',
      ],
    }),
    provideApiClientFake(),
    provideActionsFake(),
    provideTrackerFake(),
    provideWidgetRegistryFake(),
    {
      // Nobody arranged these pages, so they show only their own content.
      provide: LayoutRegistry,
      useValue: {
        find: () => undefined,
        load: () => Promise.reject(new Error('No layouts here')),
      } satisfies LayoutRegistry,
    },
    provideWorkflowRepositoryFake(),
    provideSourceConnectionRepositoryFake(),
    provideUserRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(WorkflowRepositoryFake).setWorkflows(
        seed.workflows ?? workflowMother.list(5),
      );
      inject(SourceConnectionRepositoryFake).setSourceConnections(
        seed.sourceConnections ?? sourceConnectionMother.list(5),
      );
    }),
  ]);
}
