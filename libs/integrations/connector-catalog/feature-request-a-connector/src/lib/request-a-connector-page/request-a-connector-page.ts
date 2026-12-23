import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ConnectorCatalogStore } from '@marketplace/integrations/connector-catalog/data-access';
import { STEPS } from '../request-a-connector-steps';

/** Tell us which system you miss. */
@Component({
  selector: 'integrations-request-a-connector-page',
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
  templateUrl: './request-a-connector-page.html',
})
export class RequestAConnectorPage {
  private readonly store = inject(ConnectorCatalogStore);

  protected readonly flow = injectFormFlow(
    'integrations/connector-catalog/request-a-connector',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Request a connector',
      description: 'Tell us which system you miss.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('request-a-connector', this.flow.answers()),
    );
  }
}
