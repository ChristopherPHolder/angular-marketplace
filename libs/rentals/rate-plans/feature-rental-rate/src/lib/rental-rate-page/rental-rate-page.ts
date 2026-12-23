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
import { RatePlansStore } from '@marketplace/rentals/rate-plans/data-access';
import { RentalRatePageFacts } from '../rental-rate-page-facts/rental-rate-page-facts';
import { RentalRatePageStory } from '../rental-rate-page-story/rental-rate-page-story';

/** The prices in it, its discounts, and since when it counts. */
@Component({
  selector: 'rentals-rental-rate-page',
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
    RateCardTile,
    RateCardTitlePipe,
    RecordHeading,
    RentalRatePageFacts,
    RentalRatePageStory,
    Slot,
    TextPipe,
  ],
  templateUrl: './rental-rate-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class RentalRatePage {
  private readonly store = inject(RatePlansStore);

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
    this.rateCard.hasValue() ? this.store.steps(this.rateCard.value()) : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const rateCard = this.rateCard.hasValue()
        ? this.rateCard.value()
        : undefined;
      return {
        title: rateCard ? rateCardTitle(rateCard) : 'Rental rate',
        description:
          'The prices in it, its discounts, and since when it counts.',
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
