import { Component, inject } from '@angular/core';
import { FeedsStore } from '@marketplace/catalog-ops/feeds/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../add-a-product-feed-steps';
import { sourceConnectionDraftFrom } from '../source-connection-draft';

/** Point us at data that updates itself. */
@Component({
  selector: 'catalog-ops-add-a-product-feed-page',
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
  templateUrl: './add-a-product-feed-page.html',
})
export class AddAProductFeedPage {
  private readonly store = inject(FeedsStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'catalog-ops/feeds/add-a-product-feed',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Add a product feed',
      description: 'Point us at data that updates itself.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    const draft = sourceConnectionDraftFrom(this.flow.answers(), {
      personId: this.session.user()?.id ?? '',
    });
    return this.flow.send(() => this.store.connect(draft));
  }
}
