import { Component, computed, inject } from '@angular/core';
import { TemplatesStore } from '@marketplace/automation/templates/data-access';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import {
  Arrangement,
  Each,
  PageLayout,
  RecordHeading,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Permissions } from '@marketplace/core/permissions/util';
import { Moment, Moments } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Workflow, workflowTitle } from '@marketplace/entities/workflow/model';
import {
  WorkflowCard,
  WorkflowHighlight,
  WorkflowInspector,
  WorkflowLabel,
  WorkflowTitlePipe,
} from '@marketplace/entities/workflow/ui';
import { WorkflowTemplatePageFacts } from '../workflow-template-page-facts/workflow-template-page-facts';
import { WorkflowTemplatePageStory } from '../workflow-template-page-story/workflow-template-page-story';

/** What it does, step by step, before you make it yours. */
@Component({
  selector: 'automation-workflow-template-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    Each,
    LoadFailure,
    LoadingState,
    Moments,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
    WorkflowCard,
    WorkflowHighlight,
    WorkflowInspector,
    WorkflowLabel,
    WorkflowTemplatePageFacts,
    WorkflowTemplatePageStory,
    WorkflowTitlePipe,
  ],
  templateUrl: './workflow-template-page.html',
  styles: `
    section {
      margin-block-start: calc(var(--space) * 8);
    }
    section:first-child {
      margin-block-start: 0;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class WorkflowTemplatePage {
  private readonly store = inject(TemplatesStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('automation.templates.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly workflow = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly moments = computed((): readonly Moment[] => {
    const workflow = this.workflow.hasValue()
      ? this.workflow.value()
      : undefined;
    return [
      { label: 'Last run', at: workflow?.lastRunAt },
      { label: 'Changed', at: workflow?.updatedAt },
    ];
  });

  constructor() {
    describePage(() => {
      const workflow = this.workflow.hasValue()
        ? this.workflow.value()
        : undefined;
      return {
        title: workflow ? workflowTitle(workflow) : 'Workflow template',
        description: workflow?.purpose,
        isPrivate: true,
      };
    });
  }

  protected async save(changes: Partial<Workflow>): Promise<void> {
    const workflow = this.workflow.value();
    if (!workflow) return;
    await this.saving.run(async () =>
      this.workflow.set(await this.store.change(workflow.id, changes)),
    );
  }
}
