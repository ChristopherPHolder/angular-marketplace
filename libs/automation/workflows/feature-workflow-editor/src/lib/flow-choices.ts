import { Service, computed, inject } from '@angular/core';
import { WorkflowsStore } from '@marketplace/automation/workflows/data-access';
import {
  BY_HAND,
  BY_WORKFLOW,
  FLOW_TRIGGERS,
  FlowProblem,
  FlowSurroundings,
  actionOf,
  actionsFor,
  aroundFlow,
  checkFlow,
  isUsable,
  triggerOf,
  valuesAt,
} from '@marketplace/automation/workflows/util';
import { Modules } from '@marketplace/core/modules/util';
import { Permissions } from '@marketplace/core/permissions/util';
import { Session } from '@marketplace/core/session/util';
import type { WorkflowKind } from '@marketplace/entities/workflow/model';
import { FlowEditing } from './flow-editing';
import type { StepChoices } from './step-form';

/** What this market has to offer for a workflow, and what is wrong with this one. */
@Service({ autoProvided: false })
export class FlowChoices {
  private readonly editing = inject(FlowEditing);
  private readonly modules = inject(Modules);
  private readonly permissions = inject(Permissions);
  private readonly session = inject(Session);
  private readonly store = inject(WorkflowsStore);
  private readonly workflows = this.store.all();
  private readonly colleagues = this.store.colleagues();

  private readonly others = computed(() =>
    this.workflows.hasValue() ? this.workflows.value().items : undefined,
  );
  /** Nobody is told that a table is missing while the tables are still loading. */
  private readonly around = computed((): FlowSurroundings => {
    const others = this.others();
    const id = this.editing.id();
    return others ? aroundFlow(others, id) : { id };
  });
  private readonly about = computed(() => {
    const start = this.editing
      .flow()
      .steps.find(({ type }) => type === 'trigger');
    return triggerOf(start?.uses)?.about;
  });

  readonly triggers = computed(() =>
    FLOW_TRIGGERS.filter(({ module }) => this.has(module)),
  );
  /** Only what fits what the workflow is about. */
  readonly actions = computed(() =>
    actionsFor(this.about()).filter(({ module }) => this.has(module)),
  );
  readonly problems = computed((): readonly FlowProblem[] => [
    ...checkFlow(this.editing.flow(), this.around()),
    ...this.forbidden(),
  ]);

  for(stepId: string): StepChoices {
    const people = this.colleagues.hasValue() ? this.colleagues.value() : [];
    return {
      known: valuesAt(this.editing.flow(), stepId, this.around()),
      triggers: this.triggers(),
      actions: this.actions(),
      colleagues: people.map(({ id, name }) => ({ value: id, label: name })),
      chains: this.optionsOf('approval'),
      tables: this.optionsOf('table'),
      workflows: this.optionsOf('flow').filter(
        ({ value }) => value !== this.editing.id(),
      ),
    };
  }

  /** How it can be tried by hand, and started. */
  readonly isByHand = computed(() =>
    this.editing
      .flow()
      .steps.some(({ uses }) => uses === BY_HAND || uses === BY_WORKFLOW),
  );

  /** It runs in the name of whoever looks after it, so it can't do more than they can. */
  private forbidden(): readonly FlowProblem[] {
    if (this.session.user()?.id !== this.editing.ownerId()) return [];
    return this.editing.flow().steps.flatMap(({ id, type, uses }) => {
      const action = type === 'action' ? actionOf(uses) : undefined;
      return action && !this.permissions.can(action.permission)
        ? [
            {
              level: 'error' as const,
              stepId: id,
              text: 'You aren’t allowed to do this yourself',
            },
          ]
        : [];
    });
  }

  private optionsOf(kind: WorkflowKind) {
    return (this.others() ?? [])
      .filter((one) => one.kind === kind && isUsable(one))
      .map(({ id, name }) => ({ value: id, label: name }));
  }

  private has(module: string | undefined): boolean {
    return !module || this.modules.isOn(module);
  }
}
