import { Component, computed, inject } from '@angular/core';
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
import { Moment, Moments, NextSteps } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  Repair,
  RepairStatus,
  repairTitle,
} from '@marketplace/entities/repair/model';
import {
  RepairCard,
  RepairHighlight,
  RepairInspector,
  RepairLabel,
  RepairTitlePipe,
} from '@marketplace/entities/repair/ui';
import { JobsStore } from '@marketplace/repairs/jobs/data-access';
import { RepairPageFacts } from '../repair-page-facts/repair-page-facts';
import { RepairPageStory } from '../repair-page-story/repair-page-story';

/** The fault, what was found, what it costs and where it stands. */
@Component({
  selector: 'repairs-repair-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    Each,
    LoadFailure,
    LoadingState,
    Moments,
    NextSteps,
    PageLayout,
    RecordHeading,
    RepairCard,
    RepairHighlight,
    RepairInspector,
    RepairLabel,
    RepairPageFacts,
    RepairPageStory,
    RepairTitlePipe,
    Slot,
    TextPipe,
  ],
  templateUrl: './repair-page.html',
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
export class RepairPage {
  private readonly store = inject(JobsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('repairs.jobs.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly repair = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly moments = computed((): readonly Moment[] => {
    const repair = this.repair.hasValue() ? this.repair.value() : undefined;
    return [
      { label: 'Received', at: repair?.receivedAt },
      { label: 'Promised for', at: repair?.promisedAt },
    ];
  });
  protected readonly steps = computed(() =>
    this.repair.hasValue() && this.permissions.can('repairs.jobs.manage')
      ? this.store.steps(this.repair.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const repair = this.repair.hasValue() ? this.repair.value() : undefined;
      return {
        title: repair ? repairTitle(repair) : 'Repair',
        description: repair?.diagnosis,
        isPrivate: true,
      };
    });
  }

  protected async move(status: RepairStatus): Promise<void> {
    const repair = this.repair.value();
    if (!repair) return;
    await this.moving.run(async () =>
      this.repair.set(await this.store.move(repair, status)),
    );
  }
  protected async save(changes: Partial<Repair>): Promise<void> {
    const repair = this.repair.value();
    if (!repair) return;
    await this.saving.run(async () =>
      this.repair.set(await this.store.change(repair.id, changes)),
    );
  }
}
