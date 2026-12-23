import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ManagedServicesStore } from '@marketplace/seller-relations/managed-services/data-access';
import { STEPS } from '../list-a-service-provider-steps';

/** Add somebody who helps sellers sell. */
@Component({
  selector: 'seller-relations-list-a-service-provider-page',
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
  templateUrl: './list-a-service-provider-page.html',
})
export class ListAServiceProviderPage {
  private readonly store = inject(ManagedServicesStore);

  protected readonly flow = injectFormFlow(
    'seller-relations/managed-services/list-a-service-provider',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'List a service provider',
      description: 'Add somebody who helps sellers sell.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('list-a-service-provider', this.flow.answers()),
    );
  }
}
