import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { WorkflowsApi } from '@marketplace/automation/workflows/data-access';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { LayoutRegistry } from '@marketplace/core/layout/util';
import { provideSignedInUser } from '@marketplace/core/session/testing';
import { provideTrackerFake } from '@marketplace/core/tracking/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import {
  UserRepositoryFake,
  provideUserRepositoryFake,
  userMother,
} from '@marketplace/entities/user/testing';
import type { Workflow } from '@marketplace/entities/workflow/model';
import {
  WorkflowRepositoryFake,
  provideWorkflowRepositoryFake,
  workflowMother,
} from '@marketplace/entities/workflow/testing';
import { WorkflowsApiFake } from './workflows-api-fake';

export interface WorkflowsSeed {
  /** A few believable ones, unless a test says otherwise. */
  readonly workflows?: readonly Workflow[];
  /** Everything about automation, unless a test says otherwise. */
  readonly permissions?: readonly string[];
}

const EVERYTHING = [
  ...['home', 'workflows', 'templates', 'runs', 'approvals', 'schedules'],
  ...['decision-tables', 'connectors', 'data-flows', 'robots'],
].flatMap((domain) => [
  `automation.${domain}.view`,
  `automation.${domain}.manage`,
]);

/** A market whose workflows live in memory, with Noor Vale signed in and two colleagues. */
export function provideWorkflowsFakes({
  workflows = workflowMother.list(6, { kind: 'flow' }),
  permissions = EVERYTHING,
}: WorkflowsSeed = {}): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'harbour', name: 'Harbour' }),
    provideSignedInUser({ id: 'demo:3', name: 'Noor Vale', permissions }),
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
    provideUserRepositoryFake(),
    WorkflowsApiFake,
    { provide: WorkflowsApi, useExisting: WorkflowsApiFake },
    provideEnvironmentInitializer(() => {
      inject(WorkflowRepositoryFake).setWorkflows(workflows);
      inject(UserRepositoryFake).setUsers([
        userMother.build({ id: 'demo:3', name: 'Noor Vale', role: 'staff' }),
        userMother.build({ id: 'demo:27', name: 'Tarek Moss', role: 'staff' }),
        userMother.build({ id: 'demo:54', name: 'Ines Quill', role: 'staff' }),
        userMother.build({ id: 'demo:7', name: 'Ada Buyer', role: 'member' }),
      ]);
    }),
  ]);
}
