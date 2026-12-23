import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { LabelsBadgesStore } from '@marketplace/merchandising/labels-badges/data-access';
import { STEPS } from '../design-a-badge-steps';

/** Choose a few words and a colour that say something true. */
@Component({
  selector: 'merchandising-design-a-badge-page',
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
  templateUrl: './design-a-badge-page.html',
})
export class DesignABadgePage {
  private readonly store = inject(LabelsBadgesStore);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly flow = injectFormFlow(
    'merchandising/labels-badges/design-a-badge',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Design a badge',
      description: 'Choose a few words and a colour that say something true.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('design-a-badge', this.flow.answers(), this.listingId()),
    );
  }
}
