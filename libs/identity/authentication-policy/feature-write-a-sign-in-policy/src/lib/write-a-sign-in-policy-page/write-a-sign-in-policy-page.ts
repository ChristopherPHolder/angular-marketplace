import { Component, inject, signal } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { AuthenticationPolicyStore } from '@marketplace/identity/authentication-policy/data-access';
import { policyDraftFrom } from '../policy-draft';
import { STEPS } from '../write-a-sign-in-policy-steps';

/** State what is required, from whom and from when. */
@Component({
  selector: 'identity-write-a-sign-in-policy-page',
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
  templateUrl: './write-a-sign-in-policy-page.html',
})
export class WriteASignInPolicyPage {
  private readonly store = inject(AuthenticationPolicyStore);
  private readonly session = inject(Session);

  protected readonly flow = injectFormFlow(
    'identity/authentication-policy/write-a-sign-in-policy',
    STEPS,
  );
  protected readonly createdId = signal('');

  constructor() {
    describePage(() => ({
      title: 'Write a sign-in policy',
      description: 'State what is required, from whom and from when.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const draft = policyDraftFrom(this.flow.answers(), {
        personId: this.session.user()?.id ?? '',
      });
      const { id } = await this.store.add(draft);
      this.createdId.set(id);
    });
  }
}
