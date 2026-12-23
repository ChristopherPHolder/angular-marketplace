import { Component, computed, inject } from '@angular/core';
import { ActionsMenu, MenuAction } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageLayout, RecordHeading, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Moment, Moments, NextSteps } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ListingCollection } from '@marketplace/entities/listing/ui';
import {
  Offer,
  OfferStatus,
  offerTitle,
} from '@marketplace/entities/offer/model';
import {
  OfferHighlight,
  OfferInspector,
  OfferLabel,
  OfferTitlePipe,
} from '@marketplace/entities/offer/ui';
import { OffersStore } from '@marketplace/purchase/offers/data-access';
import { OfferPageFacts } from '../offer-page-facts/offer-page-facts';
import { OfferPageStory } from '../offer-page-story/offer-page-story';

const ACTIONS: readonly MenuAction[] = [
  {
    name: 'checkout.start',
    label: 'Go to checkout',
    icon: 'credit-card',
    isMain: true,
  },
];

/** Where you two stand. */
@Component({
  selector: 'purchase-offer-page',
  imports: [
    ActionsMenu,
    Alert,
    ListingCollection,
    LoadFailure,
    LoadingState,
    Moments,
    NextSteps,
    OfferHighlight,
    OfferInspector,
    OfferLabel,
    OfferPageFacts,
    OfferPageStory,
    OfferTitlePipe,
    PageLayout,
    RecordHeading,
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

  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly offer = this.store.one(this.id);
  private readonly around = this.store.listings(() => ({ pageSize: 4 }));
  protected readonly others = computed(() =>
    this.around.hasValue() ? this.around.value().items : [],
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
  protected async save(changes: Partial<Offer>): Promise<void> {
    const offer = this.offer.value();
    if (!offer) return;
    await this.saving.run(async () =>
      this.offer.set(await this.store.change(offer.id, changes)),
    );
  }
}
