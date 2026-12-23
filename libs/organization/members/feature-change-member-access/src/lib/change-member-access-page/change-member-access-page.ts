import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { MembersStore } from '@marketplace/organization/members/data-access';
import { STEPS } from '../change-member-access-steps';

/** Change what one colleague may do. */
@Component({
  selector: 'organization-change-member-access-page',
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
  templateUrl: './change-member-access-page.html',
})
export class ChangeMemberAccessPage {
  private readonly store = inject(MembersStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'organization/members/change-member-access',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Change member access',
      description: 'Change what one colleague may do.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'change-member-access',
        this.flow.answers(),
        this.userId(),
      ),
    );
  }
}
