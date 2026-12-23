import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { TranslationsStore } from '@marketplace/product-data/translations/data-access';
import { STEPS } from '../translate-an-item-steps';

/** Translate the meaning, not the words. */
@Component({
  selector: 'product-data-translate-an-item-page',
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
  templateUrl: './translate-an-item-page.html',
})
export class TranslateAnItemPage {
  private readonly store = inject(TranslationsStore);

  protected readonly flow = injectFormFlow(
    'product-data/translations/translate-an-item',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Translate an item',
      description: 'Translate the meaning, not the words.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('translate-an-item', this.flow.answers()),
    );
  }
}
