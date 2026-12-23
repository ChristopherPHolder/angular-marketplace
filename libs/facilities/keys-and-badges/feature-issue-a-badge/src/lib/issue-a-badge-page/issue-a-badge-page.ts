import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { KeysAndBadgesStore } from '@marketplace/facilities/keys-and-badges/data-access';
import { STEPS } from '../issue-a-badge-steps';

/** Give somebody access to the doors they need. */
@Component({
  selector: 'facilities-issue-a-badge-page',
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
  templateUrl: './issue-a-badge-page.html',
})
export class IssueABadgePage {
  private readonly store = inject(KeysAndBadgesStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'facilities/keys-and-badges/issue-a-badge',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Issue a badge',
      description: 'Give somebody access to the doors they need.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('issue-a-badge', this.flow.answers(), this.userId()),
    );
  }
}
