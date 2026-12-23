import { Component, computed, inject } from '@angular/core';
import { PayoutRunsStore } from '@marketplace/commissions/payout-runs/data-access';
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
  Payout,
  PayoutStatus,
  payoutTitle,
} from '@marketplace/entities/payout/model';
import {
  PayoutCard,
  PayoutHighlight,
  PayoutInspector,
  PayoutLabel,
  PayoutTitlePipe,
} from '@marketplace/entities/payout/ui';
import { PayoutRunPageFacts } from '../payout-run-page-facts/payout-run-page-facts';
import { PayoutRunPageStory } from '../payout-run-page-story/payout-run-page-story';

/** What makes up one payment and where it went. */
@Component({
  selector: 'commissions-payout-run-page',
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
    PayoutCard,
    PayoutHighlight,
    PayoutInspector,
    PayoutLabel,
    PayoutRunPageFacts,
    PayoutRunPageStory,
    PayoutTitlePipe,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './payout-run-page.html',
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
export class PayoutRunPage {
  private readonly store = inject(PayoutRunsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('commissions.payout-runs.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly payout = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly moments = computed((): readonly Moment[] => {
    const payout = this.payout.hasValue() ? this.payout.value() : undefined;
    return [
      { label: 'Sales from', at: payout?.from },
      { label: 'Sales until', at: payout?.to },
      { label: 'Created', at: payout?.createdAt },
      { label: 'Arrives', at: payout?.arrivesAt },
    ];
  });
  protected readonly steps = computed(() =>
    this.payout.hasValue() &&
    this.permissions.can('commissions.payout-runs.manage')
      ? this.store.steps(this.payout.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const payout = this.payout.hasValue() ? this.payout.value() : undefined;
      return {
        title: payout ? payoutTitle(payout) : 'Payout run',
        description: 'What makes up one payment and where it went.',
        isPrivate: true,
      };
    });
  }

  protected async move(status: PayoutStatus): Promise<void> {
    const payout = this.payout.value();
    if (!payout) return;
    await this.moving.run(async () =>
      this.payout.set(await this.store.move(payout, status)),
    );
  }
  protected async save(changes: Partial<Payout>): Promise<void> {
    const payout = this.payout.value();
    if (!payout) return;
    await this.saving.run(async () =>
      this.payout.set(await this.store.change(payout.id, changes)),
    );
  }
}
