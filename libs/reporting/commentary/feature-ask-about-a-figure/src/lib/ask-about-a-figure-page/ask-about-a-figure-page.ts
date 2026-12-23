import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { CommentaryStore } from '@marketplace/reporting/commentary/data-access';
import { STEPS } from '../ask-about-a-figure-steps';

/** Ask next to the number, not in a side channel. */
@Component({
  selector: 'reporting-ask-about-a-figure-page',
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
  templateUrl: './ask-about-a-figure-page.html',
})
export class AskAboutAFigurePage {
  private readonly store = inject(CommentaryStore);

  protected readonly flow = injectFormFlow(
    'reporting/commentary/ask-about-a-figure',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Ask about a figure',
      description: 'Ask next to the number, not in a side channel.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('ask-about-a-figure', this.flow.answers()),
    );
  }
}
