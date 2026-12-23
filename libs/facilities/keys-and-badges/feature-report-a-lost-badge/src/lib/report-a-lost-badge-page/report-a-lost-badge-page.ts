import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { KeysAndBadgesStore } from '@marketplace/facilities/keys-and-badges/data-access';
import { STEPS } from '../report-a-lost-badge-steps';

/** Say so at once, and it stops opening doors. */
@Component({
  selector: 'facilities-report-a-lost-badge-page',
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
  templateUrl: './report-a-lost-badge-page.html',
})
export class ReportALostBadgePage {
  private readonly store = inject(KeysAndBadgesStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'facilities/keys-and-badges/report-a-lost-badge',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Report a lost badge',
      description: 'Say so at once, and it stops opening doors.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'report-a-lost-badge',
        this.flow.answers(),
        this.userId(),
      ),
    );
  }
}
