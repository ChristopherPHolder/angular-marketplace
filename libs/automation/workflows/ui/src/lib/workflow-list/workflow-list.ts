import { NgTemplateOutlet } from '@angular/common';
import {
  Component,
  Directive,
  TemplateRef,
  computed,
  contentChild,
  input,
  output,
  signal,
} from '@angular/core';
import { hasUnpublished } from '@marketplace/automation/workflows/util';
import { choiceIn } from '@marketplace/core/kinds/util';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { ListEmpty, ListToolbar } from '@marketplace/core/tables/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Dropdown } from '@marketplace/design-system/dropdown';
import { Icon } from '@marketplace/design-system/icon';
import { MenuItem } from '@marketplace/design-system/menu';
import {
  SegmentedControl,
  SegmentedOption,
} from '@marketplace/design-system/segmented-control';
import { Switch } from '@marketplace/design-system/switch';
import {
  Workflow,
  WORKFLOW_KIND,
  WORKFLOW_TEAM_OPTIONS,
  workflowHealth,
} from '@marketplace/entities/workflow/model';

/** Draws the line under a name, which is different for every kind: `<ng-template automationWorkflowFact let-workflow>`. */
@Directive({ selector: 'ng-template[automationWorkflowFact]' })
export class WorkflowFact {
  static ngTemplateContextGuard(
    _: WorkflowFact,
    context: unknown,
  ): context is { readonly $implicit: Workflow } {
    return true;
  }
}

type Shown = 'current' | 'archived';

/**
 * Everything of one kind that works by itself: find one, switch it on or off,
 * and see at once which one needs somebody.
 */
@Component({
  selector: 'automation-workflow-list',
  imports: [
    Badge,
    DatePipe,
    Dropdown,
    Icon,
    ListEmpty,
    ListToolbar,
    MarketLink,
    MenuItem,
    NgTemplateOutlet,
    NumberPipe,
    SegmentedControl,
    SegmentedOption,
    Switch,
    TextPipe,
  ],
  templateUrl: './workflow-list.html',
  styleUrl: './workflow-list.scss',
})
export class WorkflowList {
  readonly workflows = input.required<readonly Workflow[]>();
  /** Where one of them opens, within the market: `automation/workflows`. */
  readonly page = input.required<string>();
  readonly searchLabel = input('Search in workflows');
  readonly emptyHeading = input('Nothing works by itself yet');
  readonly emptyHint = input('');
  readonly canManage = input(false);
  /** Such as a table, which is only asked and never starts. */
  readonly isAsked = input(false);

  readonly switched = output<{
    readonly workflow: Workflow;
    readonly isOn: boolean;
  }>();
  readonly copied = output<Workflow>();
  readonly archived = output<Workflow>();

  protected readonly fact = contentChild(WorkflowFact, { read: TemplateRef });
  protected readonly orders = [
    { value: 'name', label: 'By name' },
    { value: '-lastRunAt', label: 'Ran last' },
    { value: '-runs', label: 'Runs most' },
    { value: 'successRate', label: 'Fails most' },
  ];
  protected readonly text = signal('');
  protected readonly sort = signal('name');
  protected readonly shown = signal<Shown>('current');

  protected readonly found = computed(() => {
    const wantsOld = this.shown() === 'archived';
    const workflows = this.workflows().filter(
      ({ status }) => (status === 'archived') === wantsOld,
    );
    return WORKFLOW_KIND.select(workflows, {
      text: this.text(),
      sort: this.sort(),
      pageSize: workflows.length || 1,
    }).items.map((workflow) => ({
      workflow,
      team: choiceIn(WORKFLOW_TEAM_OPTIONS, workflow.team).label,
      health: workflowHealth(workflow),
      isPublished: workflow.version > 0,
      hasChanges: hasUnpublished(workflow),
    }));
  });
  protected readonly isNarrowed = computed(
    () => this.text() !== '' || this.shown() === 'archived',
  );

  protected clear(): void {
    this.text.set('');
    this.shown.set('current');
  }
}
