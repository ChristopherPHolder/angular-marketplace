import { Component, computed, inject, linkedSignal } from '@angular/core';
import { WorkflowsStore } from '@marketplace/automation/workflows/data-access';
import { FlowCanvas } from '@marketplace/automation/workflows/ui';
import {
  EMPTY_FLOW,
  FlowChange,
  actionOf,
  compareFlows,
  readFlow,
  stepTitle,
} from '@marketplace/automation/workflows/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import {
  ItemsSkeleton,
  PageHeading,
  PageLayout,
  Slot,
} from '@marketplace/core/layout/ui';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import {
  Navigation,
  injectRouteId,
} from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Permissions } from '@marketplace/core/permissions/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Badge } from '@marketplace/design-system/badge';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import type { WorkflowVersion } from '@marketplace/entities/workflow/model';

const KINDS: Readonly<Record<FlowChange['kind'], string>> = {
  added: 'New',
  removed: 'Removed',
  changed: 'Changed',
  moved: 'Goes somewhere else',
};

/** What people read for a setting that isn't a field of an action. */
const SETTINGS: Readonly<Record<string, string>> = {
  match: 'How many have to be true',
  rules: 'What has to be true',
  field: 'What to tell apart',
  cases: 'Which of them get their own way',
  for: 'What it waits for',
  topic: 'What has to happen',
  amount: 'How long',
  unit: 'Counted in',
  chainId: 'Who has to approve it',
  every: 'How often',
  at: 'At what time',
  days: 'On which days',
  dayOfMonth: 'On which day of the month',
  weekend: 'On a weekend',
};

/** Every version that ever ran: who published it, why, and what was different. */
@Component({
  selector: 'automation-workflow-versions-page',
  imports: [
    Alert,
    Badge,
    Button,
    DatePipe,
    ErrorMessage,
    FlowCanvas,
    Icon,
    ItemsSkeleton,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './workflow-versions-page.html',
  styleUrl: './workflow-versions-page.scss',
})
export class WorkflowVersionsPage {
  private readonly store = inject(WorkflowsStore);
  private readonly navigation = inject(Navigation);
  private readonly permissions = inject(Permissions);

  /** From the address. */
  readonly id = injectRouteId();

  protected readonly workflow = this.store.one(this.id);
  protected readonly canManage = computed(() =>
    this.permissions.can('automation.workflows.manage'),
  );
  /** The newest one first. */
  protected readonly versions = computed(() =>
    this.workflow.hasValue()
      ? [...this.workflow.value().versions].sort(
          (one, other) => other.number - one.number,
        )
      : [],
  );
  protected readonly chosen = linkedSignal<number | undefined>(
    () => this.versions()[0]?.number,
  );
  protected readonly version = computed(() =>
    this.versions().find(({ number }) => number === this.chosen()),
  );
  protected readonly flow = computed(() =>
    readFlow(this.version()?.definition),
  );
  /** What is different from the version before it. */
  protected readonly changes = computed(() => {
    const before = this.versions().find(
      ({ number }) => number < (this.chosen() ?? 0),
    );
    return compareFlows(
      before ? readFlow(before.definition) : EMPTY_FLOW,
      this.flow(),
    ).map(({ step, kind, settings = [] }) => ({
      id: step.id,
      kind: KINDS[kind],
      title: stepTitle(step),
      settings: settings.map(({ name, before, after }) => ({
        label:
          actionOf(step.uses)?.fields.find((field) => field.name === name)
            ?.label ??
          SETTINGS[name] ??
          name,
        // Whole conditions are easier to see on the canvas than in one line.
        before: plain(before),
        after: plain(after),
      })),
    }));
  });
  protected readonly bringingBack = new Attempt();

  constructor() {
    describePage(() => ({
      title: this.workflow.hasValue()
        ? this.workflow.value().name
        : 'Versions of a workflow',
      isPrivate: true,
    }));
  }

  /** Becomes the draft again, so somebody looks at it before it runs. */
  protected async bringBack({ definition }: WorkflowVersion): Promise<void> {
    await this.bringingBack.run(async () => {
      await this.store.save(this.id(), { definition });
      await this.navigation.open(`automation/workflows/${this.id()}`);
    });
  }
}

function plain(value: unknown): string | undefined {
  if (Array.isArray(value)) {
    return value.every((one) => typeof one !== 'object')
      ? value.join(', ')
      : undefined;
  }
  return value === undefined || typeof value === 'object'
    ? undefined
    : String(value);
}
