import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ChangeRequestsStore } from '@marketplace/projects/change-requests/data-access';
import { STEPS } from '../request-a-change-steps';

/** Propose a change to scope, date or budget. */
@Component({
  selector: 'projects-request-a-change-page',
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
  templateUrl: './request-a-change-page.html',
})
export class RequestAChangePage {
  private readonly store = inject(ChangeRequestsStore);

  protected readonly flow = injectFormFlow(
    'projects/change-requests/request-a-change',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Request a change',
      description: 'Propose a change to scope, date or budget.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('request-a-change', this.flow.answers()),
    );
  }
}
