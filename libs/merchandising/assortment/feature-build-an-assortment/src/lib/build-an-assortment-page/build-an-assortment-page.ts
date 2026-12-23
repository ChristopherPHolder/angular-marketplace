import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { AssortmentStore } from '@marketplace/merchandising/assortment/data-access';
import { STEPS } from '../build-an-assortment-steps';

/** Set out the ranges you want to carry next season. */
@Component({
  selector: 'merchandising-build-an-assortment-page',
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
  templateUrl: './build-an-assortment-page.html',
})
export class BuildAnAssortmentPage {
  private readonly store = inject(AssortmentStore);

  protected readonly flow = injectFormFlow(
    'merchandising/assortment/build-an-assortment',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Build an assortment',
      description: 'Set out the ranges you want to carry next season.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('build-an-assortment', this.flow.answers()),
    );
  }
}
