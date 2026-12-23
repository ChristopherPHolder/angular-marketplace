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
  RateCard,
  RateCardStatus,
  rateCardTitle,
} from '@marketplace/entities/rate-card/model';
import {
  RateCardHighlight,
  RateCardInspector,
  RateCardLabel,
  RateCardTile,
  RateCardTitlePipe,
} from '@marketplace/entities/rate-card/ui';
import { RateCardsStore } from '@marketplace/shipping-desk/rate-cards/data-access';
import { RateCardPageFacts } from '../rate-card-page-facts/rate-card-page-facts';
import { RateCardPageStory } from '../rate-card-page-story/rate-card-page-story';

/** Bands by weight and zone, with surcharges. */
@Component({
  selector: 'shipping-desk-rate-card-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    Each,
    LoadFailure,
    LoadingState,
    NextSteps,
    PageLayout,
    RateCardHighlight,
    RateCardInspector,
    RateCardLabel,
    RateCardPageFacts,
    RateCardPageStory,
    RateCardTile,
    RateCardTitlePipe,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './rate-card-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class RateCardPage {
  private readonly store = inject(RateCardsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('shipping-desk.rate-cards.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly rateCard = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly steps = computed(() =>
    this.rateCard.hasValue() &&
    this.permissions.can('shipping-desk.rate-cards.manage')
      ? this.store.steps(this.rateCard.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const rateCard = this.rateCard.hasValue()
        ? this.rateCard.value()
        : undefined;
      return {
        title: rateCard ? rateCardTitle(rateCard) : 'Rate card',
        description: 'Bands by weight and zone, with surcharges.',
        isPrivate: true,
      };
    });
  }

  protected async move(status: RateCardStatus): Promise<void> {
    const rateCard = this.rateCard.value();
    if (!rateCard) return;
    await this.moving.run(async () =>
      this.rateCard.set(await this.store.move(rateCard, status)),
    );
  }
  protected async save(changes: Partial<RateCard>): Promise<void> {
    const rateCard = this.rateCard.value();
    if (!rateCard) return;
    await this.saving.run(async () =>
      this.rateCard.set(await this.store.change(rateCard.id, changes)),
    );
  }
}
