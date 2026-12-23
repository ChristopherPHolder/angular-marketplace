import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { LabelsBadgesStore } from '@marketplace/merchandising/labels-badges/data-access';
import { STEPS } from '../assign-badges-by-rule-steps';

/** Let listings earn a badge, instead of handing it out. */
@Component({
  selector: 'merchandising-assign-badges-by-rule-page',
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
  templateUrl: './assign-badges-by-rule-page.html',
})
export class AssignBadgesByRulePage {
  private readonly store = inject(LabelsBadgesStore);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly flow = injectFormFlow(
    'merchandising/labels-badges/assign-badges-by-rule',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Assign badges by rule',
      description: 'Let listings earn a badge, instead of handing it out.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'assign-badges-by-rule',
        this.flow.answers(),
        this.listingId(),
      ),
    );
  }
}
