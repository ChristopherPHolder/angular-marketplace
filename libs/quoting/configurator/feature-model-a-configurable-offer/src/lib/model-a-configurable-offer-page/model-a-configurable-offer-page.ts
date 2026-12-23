import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ConfiguratorStore } from '@marketplace/quoting/configurator/data-access';
import { STEPS } from '../model-a-configurable-offer-steps';

/** Describe what can be chosen. */
@Component({
  selector: 'quoting-model-a-configurable-offer-page',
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
  templateUrl: './model-a-configurable-offer-page.html',
})
export class ModelAConfigurableOfferPage {
  private readonly store = inject(ConfiguratorStore);

  protected readonly flow = injectFormFlow(
    'quoting/configurator/model-a-configurable-offer',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Model a configurable offer',
      description: 'Describe what can be chosen.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('model-a-configurable-offer', this.flow.answers()),
    );
  }
}
