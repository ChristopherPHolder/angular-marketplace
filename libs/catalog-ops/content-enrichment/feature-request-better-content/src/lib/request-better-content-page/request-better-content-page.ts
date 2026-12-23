import { Component, inject } from '@angular/core';
import { ContentEnrichmentStore } from '@marketplace/catalog-ops/content-enrichment/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../request-better-content-steps';

/** Ask for better titles, descriptions or translations. */
@Component({
  selector: 'catalog-ops-request-better-content-page',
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
  templateUrl: './request-better-content-page.html',
})
export class RequestBetterContentPage {
  private readonly store = inject(ContentEnrichmentStore);

  protected readonly flow = injectFormFlow(
    'catalog-ops/content-enrichment/request-better-content',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Request better content',
      description: 'Ask for better titles, descriptions or translations.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('request-better-content', this.flow.answers()),
    );
  }
}
