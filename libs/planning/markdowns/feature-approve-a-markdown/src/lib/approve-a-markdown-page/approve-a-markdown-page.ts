import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { MarkdownsStore } from '@marketplace/planning/markdowns/data-access';
import { STEPS } from '../approve-a-markdown-steps';

/** Check the margin before prices change. */
@Component({
  selector: 'planning-approve-a-markdown-page',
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
  templateUrl: './approve-a-markdown-page.html',
})
export class ApproveAMarkdownPage {
  private readonly store = inject(MarkdownsStore);

  protected readonly flow = injectFormFlow(
    'planning/markdowns/approve-a-markdown',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Approve a markdown',
      description: 'Check the margin before prices change.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('approve-a-markdown', this.flow.answers()),
    );
  }
}
