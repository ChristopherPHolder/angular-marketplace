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
  SyncRun,
  SyncRunStatus,
  syncRunTitle,
} from '@marketplace/entities/sync-run/model';
import {
  SyncRunCard,
  SyncRunHighlight,
  SyncRunInspector,
  SyncRunLabel,
  SyncRunTitlePipe,
} from '@marketplace/entities/sync-run/ui';
import { ProvisioningStore } from '@marketplace/identity/provisioning/data-access';
import { ProvisioningRunPageFacts } from '../provisioning-run-page-facts/provisioning-run-page-facts';
import { ProvisioningRunPageStory } from '../provisioning-run-page-story/provisioning-run-page-story';

/** Accounts added, changed and removed in one run. */
@Component({
  selector: 'identity-provisioning-run-page',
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
    ProvisioningRunPageFacts,
    ProvisioningRunPageStory,
    RecordHeading,
    Slot,
    SyncRunCard,
    SyncRunHighlight,
    SyncRunInspector,
    SyncRunLabel,
    SyncRunTitlePipe,
    TextPipe,
  ],
  templateUrl: './provisioning-run-page.html',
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
export class ProvisioningRunPage {
  private readonly store = inject(ProvisioningStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('identity.provisioning.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly syncRun = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly moments = computed((): readonly Moment[] => {
    const syncRun = this.syncRun.hasValue() ? this.syncRun.value() : undefined;
    return [
      { label: 'Started', at: syncRun?.startedAt },
      { label: 'Finished', at: syncRun?.finishedAt },
    ];
  });
  protected readonly steps = computed(() =>
    this.syncRun.hasValue() &&
    this.permissions.can('identity.provisioning.manage')
      ? this.store.steps(this.syncRun.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const syncRun = this.syncRun.hasValue()
        ? this.syncRun.value()
        : undefined;
      return {
        title: syncRun ? syncRunTitle(syncRun) : 'Provisioning run',
        description: syncRun?.problem,
        isPrivate: true,
      };
    });
  }

  protected async move(status: SyncRunStatus): Promise<void> {
    const syncRun = this.syncRun.value();
    if (!syncRun) return;
    await this.moving.run(async () =>
      this.syncRun.set(await this.store.move(syncRun, status)),
    );
  }
  protected async save(changes: Partial<SyncRun>): Promise<void> {
    const syncRun = this.syncRun.value();
    if (!syncRun) return;
    await this.saving.run(async () =>
      this.syncRun.set(await this.store.change(syncRun.id, changes)),
    );
  }
}
