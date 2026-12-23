import {
  Component,
  ElementRef,
  computed,
  effect,
  inject,
  linkedSignal,
  signal,
  viewChild,
} from '@angular/core';
import { WorkflowsStore } from '@marketplace/automation/workflows/data-access';
import {
  FlowCanvas,
  FlowOutline,
  PublishForm,
  StepState,
} from '@marketplace/automation/workflows/ui';
import {
  FlowLink,
  Spot,
  addStep,
  arrange,
  changeStep,
  connect,
  hasUnpublished,
  nextStepId,
  stepOf,
} from '@marketplace/automation/workflows/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { SchemaForm } from '@marketplace/core/forms/ui';
import type { FormSchema, FormValues } from '@marketplace/core/forms/util';
import {
  ItemsSkeleton,
  PageHeading,
  PageLayout,
  Slot,
} from '@marketplace/core/layout/ui';
import { PhrasePipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Permissions } from '@marketplace/core/permissions/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Alert } from '@marketplace/design-system/alert';
import { Badge } from '@marketplace/design-system/badge';
import { Button } from '@marketplace/design-system/button';
import { Drawer } from '@marketplace/design-system/drawer';
import { Icon } from '@marketplace/design-system/icon';
import {
  Toolbar,
  ToolbarButton,
  ToolbarItem,
} from '@marketplace/design-system/toolbar';
import { TooltipTrigger } from '@marketplace/design-system/tooltip';
import {
  WORKFLOW_TEAM_OPTIONS,
  Workflow,
} from '@marketplace/entities/workflow/model';
import { AddStep, NewStep } from '../add-step/add-step';
import { FlowChoices } from '../flow-choices';
import { FlowDraft, FlowEditing } from '../flow-editing';
import { StepSettings } from '../step-settings/step-settings';
import { TryOut } from '../try-out/try-out';
import { injectRouteId } from '@marketplace/core/navigation/data-access';

/** What is next to the canvas. Without anything, it is the workflow as a list. */
type Panel =
  | { readonly kind: 'step'; readonly id: string }
  | { readonly kind: 'add'; readonly spot?: Spot }
  | { readonly kind: 'try' }
  | { readonly kind: 'details' };

const DETAILS: FormSchema = {
  fields: [
    {
      name: 'name',
      label: 'What it is called',
      type: 'text',
      required: true,
      max: 80,
    },
    {
      name: 'team',
      label: 'For which team',
      type: 'choice',
      required: true,
      options: WORKFLOW_TEAM_OPTIONS,
    },
    {
      name: 'purpose',
      label: 'What it is good for',
      type: 'long-text',
      max: 300,
    },
    {
      name: 'limitPerHour',
      label: 'How often it runs in an hour at most',
      type: 'number',
      required: true,
      min: 1,
      max: 1_000,
      help: 'If something goes wrong, it doesn’t go wrong a thousand times.',
    },
    {
      name: 'minutesSaved',
      label: 'How many minutes it saves each time',
      type: 'number',
      required: true,
      min: 0,
      max: 480,
    },
  ],
};

/** Where a workflow is made: its steps on a canvas, and the settings of each. */
@Component({
  selector: 'automation-workflow-editor-page',
  imports: [
    AddStep,
    Alert,
    Badge,
    Button,
    Drawer,
    ErrorMessage,
    FlowCanvas,
    FlowOutline,
    Icon,
    ItemsSkeleton,
    MarketLink,
    PageHeading,
    PageLayout,
    PhrasePipe,
    PublishForm,
    SchemaForm,
    Slot,
    StepSettings,
    TextPipe,
    Toolbar,
    ToolbarButton,
    ToolbarItem,
    TooltipTrigger,
    TryOut,
  ],
  providers: [FlowEditing, FlowChoices],
  templateUrl: './workflow-editor-page.html',
  styleUrl: './workflow-editor-page.scss',
})
export class WorkflowEditorPage {
  private readonly store = inject(WorkflowsStore);
  private readonly permissions = inject(Permissions);
  private readonly session = inject(Session);
  protected readonly editing = inject(FlowEditing);
  protected readonly choices = inject(FlowChoices);

  /** From the address. */
  readonly id = injectRouteId();

  protected readonly workflow = this.store.one(this.id);
  protected readonly canManage = computed(() =>
    this.permissions.can('automation.workflows.manage'),
  );
  private readonly panel = signal<Panel | undefined>(undefined);
  private readonly aside = viewChild<ElementRef<HTMLElement>>('aside');

  protected readonly step = computed(() => {
    const panel = this.panel();
    return panel?.kind === 'step'
      ? stepOf(this.editing.flow(), panel.id)
      : undefined;
  });
  /** The step can be gone after an undo, and the list is there again. */
  protected readonly shown = computed(() => {
    const kind = this.panel()?.kind;
    if (kind !== 'step') return kind;
    return this.step() && this.canManage() ? kind : undefined;
  });
  /** Which steps an example came by. */
  protected readonly states = linkedSignal<
    string | undefined,
    Readonly<Record<string, StepState>>
  >({ source: () => this.shown(), computation: () => ({}) });

  protected readonly problems = computed(() =>
    this.canManage() ? this.choices.problems() : [],
  );
  /** Those about a step are where the step is. */
  protected readonly wholeProblems = computed(() =>
    this.problems().filter(({ stepId }) => !stepId),
  );
  protected readonly mistakes = computed(
    () => this.problems().filter(({ level }) => level === 'error').length,
  );
  protected readonly isOwn = computed(
    () => this.session.user()?.id === this.editing.ownerId(),
  );
  protected readonly hasChanges = computed(() => {
    const workflow = this.workflow.hasValue()
      ? this.workflow.value()
      : undefined;
    return (
      workflow !== undefined &&
      (!workflow.version ||
        hasUnpublished({
          ...workflow,
          definition: { ...this.editing.flow() },
        }))
    );
  });

  protected readonly isPublishing = signal(false);
  protected readonly publishing = new Attempt();
  protected readonly changing = new Attempt();
  /** What just happened, until something else does. */
  protected readonly news = signal<string | undefined>(undefined);
  protected readonly startedRun = signal<string | undefined>(undefined);

  protected readonly detailsSchema = DETAILS;
  protected readonly detailsStart = linkedSignal<number, FormValues>({
    source: () => this.editing.round(),
    computation: () => ({ ...this.editing.details() }),
  });

  constructor() {
    describePage(() => ({
      title: this.editing.details()?.name ?? 'Workflow',
      isPrivate: true,
    }));
    effect(() => {
      if (this.workflow.hasValue()) this.editing.open(this.workflow.value());
    });
  }

  protected show(panel?: Panel): void {
    this.panel.set(panel);
    // Below the canvas on a narrow screen, where nobody would see it change.
    if (panel) {
      this.aside()?.nativeElement.scrollIntoView?.({ block: 'nearest' });
    }
  }

  protected choose(id: string | undefined): void {
    this.show(id ? { kind: 'step', id } : undefined);
  }

  /** Nothing can come before the start, so it is there before anything else. */
  protected begin(): void {
    this.add({ type: 'trigger', settings: {} });
  }

  protected add(step: NewStep): void {
    const panel = this.panel();
    const spot = panel?.kind === 'add' ? panel.spot : undefined;
    const id = nextStepId(this.editing.flow());
    this.editing.change((flow) => arrange(addStep(flow, step, spot)));
    this.show({ kind: 'step', id });
  }

  protected move({
    id,
    x,
    y,
  }: {
    readonly id: string;
    readonly x: number;
    readonly y: number;
  }): void {
    this.editing.change((flow) => changeStep(flow, id, { x, y }));
  }

  protected connect(link: FlowLink): void {
    this.editing.change((flow) => connect(flow, link));
  }

  protected tidyUp(): void {
    this.editing.change(arrange);
  }

  protected describe(answers: FormValues): void {
    this.editing.describe(answers as Partial<FlowDraft['details']>);
  }

  protected mark(ids: readonly string[]): void {
    const { steps } = this.editing.flow();
    this.states.set(
      Object.fromEntries(
        steps.map(({ id }) => [id, ids.includes(id) ? 'done' : 'skipped']),
      ),
    );
  }

  protected async publish(note: string): Promise<void> {
    const isDone = await this.publishing.run(async () => {
      if (!(await this.editing.saveNow())) throw new Error('Not saved');
      this.workflow.set(await this.store.publish(this.id(), note));
    });
    if (!isDone) return;
    this.isPublishing.set(false);
    this.startedRun.set(undefined);
    this.news.set('Published. From now on it runs like this.');
  }

  protected async switch(workflow: Workflow): Promise<void> {
    const isOn = workflow.status !== 'on';
    await this.changing.run(async () =>
      this.workflow.set(
        isOn
          ? await this.store.switchOn(workflow)
          : await this.store.switchOff(workflow),
      ),
    );
  }

  protected async start(workflow: Workflow): Promise<void> {
    await this.changing.run(async () => {
      this.startedRun.set(await this.store.start(workflow));
      this.news.set('It started.');
    });
  }

  protected async takeOver(): Promise<void> {
    await this.changing.run(async () => {
      const workflow = await this.store.takeOver({ id: this.id() });
      this.workflow.set(workflow);
      this.editing.ownerId.set(workflow.ownerId);
    });
  }

  protected look(stepId: string): void {
    this.isPublishing.set(false);
    this.choose(stepId);
  }
}
