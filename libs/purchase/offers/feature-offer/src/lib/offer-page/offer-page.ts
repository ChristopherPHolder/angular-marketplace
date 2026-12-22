import { Component, computed, inject } from '@angular/core';
import { ActionsMenu, MenuAction } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Moment, Moments } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { OfferStatus, offerTitle } from '@marketplace/entities/offer/model';
import { OffersStore } from '@marketplace/purchase/offers/data-access';
import { OffersNextSteps } from '@marketplace/purchase/offers/ui';
import { OfferPageFacts } from '../offer-page-facts/offer-page-facts';
import { OfferPageHeading } from '../offer-page-heading/offer-page-heading';
import { OfferPageRelated } from '../offer-page-related/offer-page-related';
import { OfferPageSkeleton } from '../offer-page-skeleton/offer-page-skeleton';
import { OfferPageStory } from '../offer-page-story/offer-page-story';

const ACTIONS: readonly MenuAction[] = [
  { name: 'checkout.start', label: 'Go to checkout', icon: 'credit-card' },
];

/** Where you two stand. */
@Component({
  selector: 'purchase-offer-page',
  imports: [
    ActionsMenu,
    Alert,
    LoadFailure,
    Moments,
    OfferPageFacts,
    OfferPageHeading,
    OfferPageRelated,
    OfferPageSkeleton,
    OfferPageStory,
    OffersNextSteps,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './offer-page.html',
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
export class OfferPage {
  private readonly store = inject(OffersStore);

  protected readonly id = injectRouteId();
  protected readonly offer = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );
  protected readonly actions = ACTIONS;
  protected readonly moments = computed((): readonly Moment[] => {
    const offer = this.offer.hasValue() ? this.offer.value() : undefined;
    return [
      { label: 'Made', at: offer?.madeAt },
      { label: 'Valid until', at: offer?.expiresAt },
    ];
  });
  protected readonly steps = computed(() =>
    this.offer.hasValue() ? this.store.steps(this.offer.value()) : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const offer = this.offer.hasValue() ? this.offer.value() : undefined;
      return {
        title: offer ? offerTitle(offer) : 'Offer',
        description: offer?.message,
        isPrivate: true,
      };
    });
  }

  protected async move(status: OfferStatus): Promise<void> {
    const offer = this.offer.value();
    if (!offer) return;
    await this.moving.run(async () =>
      this.offer.set(await this.store.move(offer, status)),
    );
  }
}
