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
  Promotion,
  PromotionStatus,
  promotionTitle,
} from '@marketplace/entities/promotion/model';
import {
  PromotionCard,
  PromotionHighlight,
  PromotionInspector,
  PromotionLabel,
  PromotionTitlePipe,
} from '@marketplace/entities/promotion/ui';
import { PersonalOffersStore } from '@marketplace/personalization/personal-offers/data-access';
import { PersonalOfferPageFacts } from '../personal-offer-page-facts/personal-offer-page-facts';
import { PersonalOfferPageStory } from '../personal-offer-page-story/personal-offer-page-story';

/** Discount, terms and use of one offer. */
@Component({
  selector: 'personalization-personal-offer-page',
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
    PersonalOfferPageFacts,
    PersonalOfferPageStory,
    PromotionCard,
    PromotionHighlight,
    PromotionInspector,
    PromotionLabel,
    PromotionTitlePipe,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './personal-offer-page.html',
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
export class PersonalOfferPage {
  private readonly store = inject(PersonalOffersStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('personalization.personal-offers.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly promotion = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly moments = computed((): readonly Moment[] => {
    const promotion = this.promotion.hasValue()
      ? this.promotion.value()
      : undefined;
    return [
      { label: 'Starts', at: promotion?.startsAt },
      { label: 'Ends', at: promotion?.endsAt },
    ];
  });
  protected readonly steps = computed(() =>
    this.promotion.hasValue() &&
    this.permissions.can('personalization.personal-offers.manage')
      ? this.store.steps(this.promotion.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const promotion = this.promotion.hasValue()
        ? this.promotion.value()
        : undefined;
      return {
        title: promotion ? promotionTitle(promotion) : 'Personal offer',
        description: promotion?.terms,
        isPrivate: true,
      };
    });
  }

  protected async move(status: PromotionStatus): Promise<void> {
    const promotion = this.promotion.value();
    if (!promotion) return;
    await this.moving.run(async () =>
      this.promotion.set(await this.store.move(promotion, status)),
    );
  }
  protected async save(changes: Partial<Promotion>): Promise<void> {
    const promotion = this.promotion.value();
    if (!promotion) return;
    await this.saving.run(async () =>
      this.promotion.set(await this.store.change(promotion.id, changes)),
    );
  }
}
