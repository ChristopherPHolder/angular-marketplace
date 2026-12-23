import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ProfilesStore } from '@marketplace/personalization/profiles/data-access';
import { STEPS } from '../merge-two-profiles-steps';

/** The same person on two devices, joined only when sure. */
@Component({
  selector: 'personalization-merge-two-profiles-page',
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
  templateUrl: './merge-two-profiles-page.html',
})
export class MergeTwoProfilesPage {
  private readonly store = inject(ProfilesStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'personalization/profiles/merge-two-profiles',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Merge two profiles',
      description: 'The same person on two devices, joined only when sure.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('merge-two-profiles', this.flow.answers(), this.userId()),
    );
  }
}
