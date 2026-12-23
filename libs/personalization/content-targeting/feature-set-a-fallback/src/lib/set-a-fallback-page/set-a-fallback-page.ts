import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ContentTargetingStore } from '@marketplace/personalization/content-targeting/data-access';
import { STEPS } from '../set-a-fallback-steps';

/** Nobody should get an empty space. */
@Component({
  selector: 'personalization-set-a-fallback-page',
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
  templateUrl: './set-a-fallback-page.html',
})
export class SetAFallbackPage {
  private readonly store = inject(ContentTargetingStore);

  protected readonly flow = injectFormFlow(
    'personalization/content-targeting/set-a-fallback',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Set a fallback',
      description: 'Nobody should get an empty space.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('set-a-fallback', this.flow.answers()),
    );
  }
}
