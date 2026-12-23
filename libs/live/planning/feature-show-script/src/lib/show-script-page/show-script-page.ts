import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { PlanningStore } from '@marketplace/live/planning/data-access';
import { STEPS } from '../show-script-steps';

/** What you say and show, minute by minute. */
@Component({
  selector: 'live-show-script-page',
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
  templateUrl: './show-script-page.html',
})
export class ShowScriptPage {
  private readonly store = inject(PlanningStore);

  /** What it is about, from the address: `?listingId=demo:4`. */
  readonly listingId = input<string>();

  protected readonly flow = injectFormFlow('live/planning/show-script', STEPS);

  constructor() {
    describePage(() => ({
      title: 'Show script',
      description: 'What you say and show, minute by minute.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('show-script', this.flow.answers(), this.listingId()),
    );
  }
}
