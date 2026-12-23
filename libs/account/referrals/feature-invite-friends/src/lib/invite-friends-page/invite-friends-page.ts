import { Component, inject, input } from '@angular/core';
import { ReferralsStore } from '@marketplace/account/referrals/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { STEPS } from '../invite-friends-steps';

/** Bring somebody along, and you both get something. */
@Component({
  selector: 'account-invite-friends-page',
  imports: [FormFlowView, FormSuccess, PageHeading, PageLayout, Slot],
  templateUrl: './invite-friends-page.html',
})
export class InviteFriendsPage {
  private readonly store = inject(ReferralsStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'account/referrals/invite-friends',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Invite friends',
      description: 'Bring somebody along, and you both get something.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('invite-friends', this.flow.answers(), this.userId()),
    );
  }
}
