import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ConfiguratorStore } from '@marketplace/product/configurator/data-access';
import { STEPS } from '../build-your-own-steps';

/** Choose the base, the finish and the extras. */
@Component({
  selector: 'product-build-your-own-page',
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
  templateUrl: './build-your-own-page.html',
})
export class BuildYourOwnPage {
  private readonly store = inject(ConfiguratorStore);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly flow = injectFormFlow(
    'product/configurator/build-your-own',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Build your own',
      description: 'Choose the base, the finish and the extras.',
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('build-your-own', this.flow.answers(), this.listingId()),
    );
  }
}
