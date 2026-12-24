import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { OnboardingStore } from '@marketplace/selling/onboarding/data-access';
import { OpenAShop } from '../open-a-shop/open-a-shop';
import { ShopSteps } from '../shop-steps/shop-steps';

/** From “I’d like to sell” to a shop with something in it. */
@Component({
  selector: 'selling-start-selling-page',
  imports: [
    ErrorMessage,
    LoadingState,
    OpenAShop,
    PageHeading,
    PageLayout,
    ShopSteps,
    Slot,
    TextPipe,
  ],
  templateUrl: './start-selling-page.html',
})
export class StartSellingPage {
  private readonly store = inject(OnboardingStore);

  protected readonly own = this.store.own();
  protected readonly shop = computed(() =>
    this.own.hasValue() ? this.own.value().items.at(0) : undefined,
  );
  protected readonly intro = computed(() =>
    this.store.isReviewed()
      ? 'Three answers are enough. We have a look at every new shop, usually within a day.'
      : 'Three answers are enough, and your shop is open.',
  );
  protected readonly listings = this.store.listingCount(this.shop);

  constructor() {
    describePage(() => ({ title: 'Start selling', isPrivate: true }));
  }
}
