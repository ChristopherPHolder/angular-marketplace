import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { CreatorsStore } from '@marketplace/marketing/creators/data-access';
import { STEPS } from '../creator-brief-steps';

/** Say what you need, and leave the how to them. */
@Component({
  selector: 'marketing-creator-brief-page',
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
  templateUrl: './creator-brief-page.html',
})
export class CreatorBriefPage {
  private readonly store = inject(CreatorsStore);

  protected readonly flow = injectFormFlow(
    'marketing/creators/creator-brief',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Creator brief',
      description: 'Say what you need, and leave the how to them.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('creator-brief', this.flow.answers()),
    );
  }
}
