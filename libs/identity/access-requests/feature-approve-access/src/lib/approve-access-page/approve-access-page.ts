import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { AccessRequestsStore } from '@marketplace/identity/access-requests/data-access';
import { STEPS } from '../approve-access-steps';

/** Grant the least that does the job. */
@Component({
  selector: 'identity-approve-access-page',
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
  templateUrl: './approve-access-page.html',
})
export class ApproveAccessPage {
  private readonly store = inject(AccessRequestsStore);

  protected readonly flow = injectFormFlow(
    'identity/access-requests/approve-access',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Approve access',
      description: 'Grant the least that does the job.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('approve-access', this.flow.answers()),
    );
  }
}
