import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { PriceComparisonStore } from '@marketplace/marketing/price-comparison/data-access';
import { STEPS } from '../feed-editor-steps';
import { sourceConnectionDraftFrom } from '../source-connection-draft';

/** Where to send listings, and how often. */
@Component({
  selector: 'marketing-feed-editor-page',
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
  templateUrl: './feed-editor-page.html',
})
export class FeedEditorPage {
  private readonly store = inject(PriceComparisonStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'marketing/price-comparison/feed-editor',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Feed editor',
      description: 'Where to send listings, and how often.',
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
