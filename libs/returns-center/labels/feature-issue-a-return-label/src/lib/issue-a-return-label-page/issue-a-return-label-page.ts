import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { LabelsStore } from '@marketplace/returns-center/labels/data-access';
import { STEPS } from '../issue-a-return-label-steps';

/** A label by mail for somebody without a printer. */
@Component({
  selector: 'returns-center-issue-a-return-label-page',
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
  templateUrl: './issue-a-return-label-page.html',
})
export class IssueAReturnLabelPage {
  private readonly store = inject(LabelsStore);

  protected readonly flow = injectFormFlow(
    'returns-center/labels/issue-a-return-label',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Issue a return label',
      description: 'A label by mail for somebody without a printer.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('issue-a-return-label', this.flow.answers()),
    );
  }
}
