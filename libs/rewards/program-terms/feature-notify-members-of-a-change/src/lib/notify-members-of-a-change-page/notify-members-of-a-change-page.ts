import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ProgramTermsStore } from '@marketplace/rewards/program-terms/data-access';
import { STEPS } from '../notify-members-of-a-change-steps';

/** Tell members plainly what changes for them. */
@Component({
  selector: 'rewards-notify-members-of-a-change-page',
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
  templateUrl: './notify-members-of-a-change-page.html',
})
export class NotifyMembersOfAChangePage {
  private readonly store = inject(ProgramTermsStore);

  protected readonly flow = injectFormFlow(
    'rewards/program-terms/notify-members-of-a-change',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Notify members of a change',
      description: 'Tell members plainly what changes for them.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('notify-members-of-a-change', this.flow.answers()),
    );
  }
}
