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
import { NextSteps } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  Bidder,
  BidderStatus,
  bidderTitle,
} from '@marketplace/entities/bidder/model';
import {
  BidderCard,
  BidderHighlight,
  BidderInspector,
  BidderLabel,
  BidderTitlePipe,
} from '@marketplace/entities/bidder/ui';
import { BiddersStore } from '@marketplace/saleroom/bidders/data-access';
import { BidderPageFacts } from '../bidder-page-facts/bidder-page-facts';

/** Their paddle, their limit and what they won. */
@Component({
  selector: 'saleroom-bidder-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    BidderCard,
    BidderHighlight,
    BidderInspector,
    BidderLabel,
    BidderPageFacts,
    BidderTitlePipe,
    Each,
    LoadFailure,
    LoadingState,
    NextSteps,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './bidder-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class BidderPage {
  private readonly store = inject(BiddersStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('saleroom.bidders.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly bidder = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly steps = computed(() =>
    this.bidder.hasValue() && this.permissions.can('saleroom.bidders.manage')
      ? this.store.steps(this.bidder.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const bidder = this.bidder.hasValue() ? this.bidder.value() : undefined;
      return {
        title: bidder ? bidderTitle(bidder) : 'Bidder',
        description: 'Their paddle, their limit and what they won.',
        isPrivate: true,
      };
    });
  }

  protected async move(status: BidderStatus): Promise<void> {
    const bidder = this.bidder.value();
    if (!bidder) return;
    await this.moving.run(async () =>
      this.bidder.set(await this.store.move(bidder, status)),
    );
  }
  protected async save(changes: Partial<Bidder>): Promise<void> {
    const bidder = this.bidder.value();
    if (!bidder) return;
    await this.saving.run(async () =>
      this.bidder.set(await this.store.change(bidder.id, changes)),
    );
  }
}
