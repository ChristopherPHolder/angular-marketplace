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
import { OfferPageHeader } from '../offer-page-header/offer-page-header';
import { OfferPageMainSection } from '../offer-page-main-section/offer-page-main-section';
import { OfferPageRelatedSection } from '../offer-page-related-section/offer-page-related-section';
import { OfferPageSkeleton } from '../offer-page-skeleton/offer-page-skeleton';
import { OfferPageSummary } from '../offer-page-summary/offer-page-summary';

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
    OfferPageHeader,
    OfferPageMainSection,
    OfferPageRelatedSection,
    OfferPageSkeleton,
    OfferPageSummary,
    OffersNextSteps,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './offer-page.html',
  styles: `
    .columns {
      display: grid;
      gap: calc(var(--space) * 8);
      margin-block: calc(var(--space) * 6);
    }
    .columns > div {
      display: grid;
      align-content: start;
      gap: calc(var(--space) * 8);
      min-inline-size: 0;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font-family: var(--font-heading);
      font-size: 1.25rem;
    }
    @media (width >= 60rem) {
      .columns {
        grid-template-columns: minmax(0, 1fr) 22rem;
      }
      aside {
        position: sticky;
        inset-block-start: calc(var(--space) * 4);
        align-self: start;
      }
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
