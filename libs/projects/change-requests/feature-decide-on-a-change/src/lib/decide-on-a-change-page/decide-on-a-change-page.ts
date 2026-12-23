import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ChangeRequestsStore } from '@marketplace/projects/change-requests/data-access';
import { STEPS } from '../decide-on-a-change-steps';

/** Accept, decline or send back. */
@Component({
  selector: 'projects-decide-on-a-change-page',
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
  templateUrl: './decide-on-a-change-page.html',
})
export class DecideOnAChangePage {
  private readonly store = inject(ChangeRequestsStore);

  protected readonly flow = injectFormFlow(
    'projects/change-requests/decide-on-a-change',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Decide on a change',
      description: 'Accept, decline or send back.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('decide-on-a-change', this.flow.answers()),
    );
  }
}
