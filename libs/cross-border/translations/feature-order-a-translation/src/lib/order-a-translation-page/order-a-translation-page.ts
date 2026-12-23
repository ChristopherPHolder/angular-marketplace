import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { TranslationsStore } from '@marketplace/cross-border/translations/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../order-a-translation-steps';

/** Sell to people who don’t read your language. */
@Component({
  selector: 'cross-border-order-a-translation-page',
  imports: [
    Button,
    FormFlowView,
    FormSuccess,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './order-a-translation-page.html',
})
export class OrderATranslationPage {
  private readonly store = inject(TranslationsStore);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly flow = injectFormFlow(
    'cross-border/translations/order-a-translation',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Order a translation',
      description: 'Sell to people who don’t read your language.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'order-a-translation',
        this.flow.answers(),
        this.listingId(),
      ),
    );
  }
}
