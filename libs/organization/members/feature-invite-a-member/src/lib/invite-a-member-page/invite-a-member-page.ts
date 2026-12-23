import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { MembersStore } from '@marketplace/organization/members/data-access';
import { STEPS } from '../invite-a-member-steps';

/** Bring a colleague on board. */
@Component({
  selector: 'organization-invite-a-member-page',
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
  templateUrl: './invite-a-member-page.html',
})
export class InviteAMemberPage {
  private readonly store = inject(MembersStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'organization/members/invite-a-member',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Invite a member',
      description: 'Bring a colleague on board.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('invite-a-member', this.flow.answers(), this.userId()),
    );
  }
}
