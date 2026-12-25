import { Component, computed, inject } from '@angular/core';
import { RunsStore } from '@marketplace/automation/runs/data-access';
import { RunSteps } from '@marketplace/automation/runs/ui';
import { FlowCanvas, StepState } from '@marketplace/automation/workflows/ui';
import { readFlow, triggerOf } from '@marketplace/automation/workflows/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { choiceIn } from '@marketplace/core/kinds/util';
import {
  ItemsSkeleton,
  PageHeading,
  PageLayout,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe, TimePipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Permissions } from '@marketplace/core/permissions/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Badge } from '@marketplace/design-system/badge';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { WORKFLOW_RUN_STATUSES } from '@marketplace/entities/workflow-run/model';

const STATES: Readonly<Record<string, StepState>> = {
  done: 'done',
  waiting: 'waiting',
  failed: 'failed',
};

/** One run from the beginning to where it is: the way it took, and every step of it. */
@Component({
  selector: 'automation-run-page',
  imports: [
    Alert,
    Badge,
    Button,
    ErrorMessage,
    FlowCanvas,
    Icon,
    ItemsSkeleton,
    MarketLink,
    PageHeading,
    PageLayout,
    RunSteps,
    Slot,
    TextPipe,
    TimePipe,
  ],
  templateUrl: './run-page.html',
  styleUrl: './run-page.scss',
})
export class RunPage {
  private readonly store = inject(RunsStore);
  private readonly permissions = inject(Permissions);

  /** From the address. */
  readonly id = injectRouteId();

  protected readonly run = this.store.one(this.id);
  private readonly workflow = this.store.workflowOf(() =>
    this.run.hasValue() ? this.run.value().workflowId : undefined,
  );
  protected readonly canManage = computed(() =>
    this.permissions.can('automation.runs.manage'),
  );
  protected readonly status = computed(() =>
    this.run.hasValue()
      ? choiceIn(WORKFLOW_RUN_STATUSES, this.run.value().status)
      : undefined,
  );
  protected readonly startedBy = computed(() => {
    if (!this.run.hasValue()) return '';
    const { startedBy } = this.run.value();
    return triggerOf(startedBy)?.label ?? startedBy;
  });
  /** The version that ran then, which can be another one than today. */
  protected readonly flow = computed(() => {
    if (!this.workflow.hasValue() || !this.run.hasValue()) return readFlow({});
    const { version } = this.run.value();
    const { versions, definition } = this.workflow.value();
    return readFlow(
      versions.find(({ number }) => number === version)?.definition ??
        definition,
    );
  });
  protected readonly states = computed(() => {
    const steps = this.run.hasValue() ? this.run.value().steps : [];
    const passed = Object.fromEntries(
      steps.map(({ stepId, result }) => [stepId, STATES[result] ?? 'waiting']),
    );
    return Object.fromEntries(
      this.flow().steps.map(({ id }) => [id, passed[id] ?? 'skipped']),
    ) as Readonly<Record<string, StepState>>;
  });
  protected readonly changing = new Attempt();

  constructor() {
    describePage(() => ({
      title: this.run.hasValue() ? this.run.value().workflowName : 'Run',
      isPrivate: true,
    }));
  }

  protected async retry(): Promise<void> {
    if (!this.run.hasValue()) return;
    const run = this.run.value();
    await this.changing.run(() => this.store.retry(run));
  }

  protected async stop(): Promise<void> {
    if (!this.run.hasValue()) return;
    const run = this.run.value();
    await this.changing.run(() => this.store.stop(run));
  }
}
