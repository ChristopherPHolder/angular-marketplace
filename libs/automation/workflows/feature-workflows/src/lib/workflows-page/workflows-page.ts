import { Component, computed, inject, signal } from '@angular/core';
import { WorkflowsStore } from '@marketplace/automation/workflows/data-access';
import {
  StartAnswers,
  StartForm,
  WorkflowFact,
  WorkflowList,
} from '@marketplace/automation/workflows/ui';
import { readFlow, stepTitle } from '@marketplace/automation/workflows/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import {
  ItemsSkeleton,
  PageHeading,
  PageLayout,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Navigation } from '@marketplace/core/navigation/data-access';
import { Permissions } from '@marketplace/core/permissions/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { Drawer } from '@marketplace/design-system/drawer';
import { Icon } from '@marketplace/design-system/icon';
import {
  Workflow,
  publishedDefinition,
} from '@marketplace/entities/workflow/model';

/** Every workflow of the market: what starts it, whether it is on, and how it is doing. */
@Component({
  selector: 'automation-workflows-page',
  imports: [
    Alert,
    Button,
    Drawer,
    ErrorMessage,
    Icon,
    ItemsSkeleton,
    PageHeading,
    PageLayout,
    Slot,
    StartForm,
    TextPipe,
    WorkflowFact,
    WorkflowList,
  ],
  templateUrl: './workflows-page.html',
})
export class WorkflowsPage {
  private readonly store = inject(WorkflowsStore);
  private readonly navigation = inject(Navigation);
  private readonly texts = inject(Texts);
  private readonly permissions = inject(Permissions);

  protected readonly workflows = this.store.all('flow');
  protected readonly canManage = computed(() =>
    this.permissions.can('automation.workflows.manage'),
  );
  protected readonly isStarting = signal(false);
  protected readonly starting = new Attempt();
  protected readonly changing = new Attempt();

  constructor() {
    describePage(() => ({
      title: 'Workflows',
      description: 'What happens by itself, and what it did.',
      isPrivate: true,
    }));
  }

  protected startsWith(workflow: Workflow): string {
    const { steps } = readFlow(
      publishedDefinition(workflow) ?? workflow.definition,
    );
    const start = steps.find(({ type }) => type === 'trigger');
    return start ? stepTitle(start) : 'Nothing starts it yet';
  }

  protected async begin(answers: StartAnswers): Promise<void> {
    await this.starting.run(async () => {
      const { id } = await this.store.begin({ kind: 'flow', ...answers });
      await this.navigation.open(`automation/workflows/${id}`);
    });
  }

  protected switch(workflow: Workflow, isOn: boolean): Promise<boolean> {
    return this.changing.run(() =>
      isOn ? this.store.switchOn(workflow) : this.store.switchOff(workflow),
    );
  }

  protected copy(workflow: Workflow): Promise<boolean> {
    const { name } = workflow;
    return this.changing.run(() =>
      this.store.copy(workflow, this.texts.text('Copy of {name}', { name })),
    );
  }

  protected archive(workflow: Workflow): Promise<boolean> {
    return this.changing.run(() => this.store.archive(workflow));
  }
}
