import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { AuthenticationLabStore } from '@marketplace/quality/authentication-lab/data-access';
import { STEPS } from '../issue-an-authenticity-card-steps';

/** A card that goes with a genuine piece. */
@Component({
  selector: 'quality-issue-an-authenticity-card-page',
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
  templateUrl: './issue-an-authenticity-card-page.html',
})
export class IssueAnAuthenticityCardPage {
  private readonly store = inject(AuthenticationLabStore);

  protected readonly flow = injectFormFlow(
    'quality/authentication-lab/issue-an-authenticity-card',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Issue an authenticity card',
      description: 'A card that goes with a genuine piece.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('issue-an-authenticity-card', this.flow.answers()),
    );
  }
}
