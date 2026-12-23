import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ConnectorCatalogStore } from '@marketplace/integrations/connector-catalog/data-access';
import { STEPS } from '../publish-a-connector-steps';

/** Share what you built with other sellers. */
@Component({
  selector: 'integrations-publish-a-connector-page',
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
  templateUrl: './publish-a-connector-page.html',
})
export class PublishAConnectorPage {
  private readonly store = inject(ConnectorCatalogStore);

  protected readonly flow = injectFormFlow(
    'integrations/connector-catalog/publish-a-connector',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Publish a connector',
      description: 'Share what you built with other sellers.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('publish-a-connector', this.flow.answers()),
    );
  }
}
