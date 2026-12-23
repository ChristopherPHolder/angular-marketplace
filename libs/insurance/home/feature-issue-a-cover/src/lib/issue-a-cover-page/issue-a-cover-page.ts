import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { HomeStore } from '@marketplace/insurance/home/data-access';
import { STEPS } from '../issue-a-cover-steps';

/** Cover something sold outside the usual checkout. */
@Component({
  selector: 'insurance-issue-a-cover-page',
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
  templateUrl: './issue-a-cover-page.html',
})
export class IssueACoverPage {
  private readonly store = inject(HomeStore);

  protected readonly flow = injectFormFlow(
    'insurance/home/issue-a-cover',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Issue a cover',
      description: 'Cover something sold outside the usual checkout.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('issue-a-cover', this.flow.answers()),
    );
  }
}
