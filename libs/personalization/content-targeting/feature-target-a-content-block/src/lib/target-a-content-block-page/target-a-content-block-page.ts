import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ContentTargetingStore } from '@marketplace/personalization/content-targeting/data-access';
import { STEPS } from '../target-a-content-block-steps';

/** Show another story to those it fits. */
@Component({
  selector: 'personalization-target-a-content-block-page',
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
  templateUrl: './target-a-content-block-page.html',
})
export class TargetAContentBlockPage {
  private readonly store = inject(ContentTargetingStore);

  protected readonly flow = injectFormFlow(
    'personalization/content-targeting/target-a-content-block',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Target a content block',
      description: 'Show another story to those it fits.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('target-a-content-block', this.flow.answers()),
    );
  }
}
