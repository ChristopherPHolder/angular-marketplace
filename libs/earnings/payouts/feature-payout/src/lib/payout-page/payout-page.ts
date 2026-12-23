import { Component, computed, inject } from '@angular/core';
import { ActionsMenu, MenuAction } from '@marketplace/core/actions/ui';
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
import { PayoutsStore } from '@marketplace/earnings/payouts/data-access';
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
import { PayoutPageFacts } from '../payout-page-facts/payout-page-facts';
import { PayoutPageStory } from '../payout-page-story/payout-page-story';

const ACTIONS: readonly MenuAction[] = [
  { name: 'identity.confirm', label: 'Confirm it is you', icon: 'lock' },
];

/** Which sales are in it, and what the fees were. */
@Component({
  selector: 'earnings-payout-page',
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
    PayoutPageFacts,
    PayoutPageStory,
    PayoutTitlePipe,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './payout-page.html',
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
export class PayoutPage {
  private readonly store = inject(PayoutsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('earnings.payouts.manage'),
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

  protected readonly actions = ACTIONS;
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
    this.payout.hasValue() && this.permissions.can('earnings.payouts.manage')
      ? this.store.steps(this.payout.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const payout = this.payout.hasValue() ? this.payout.value() : undefined;
      return {
        title: payout ? payoutTitle(payout) : 'Payout',
        description: 'Which sales are in it, and what the fees were.',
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
