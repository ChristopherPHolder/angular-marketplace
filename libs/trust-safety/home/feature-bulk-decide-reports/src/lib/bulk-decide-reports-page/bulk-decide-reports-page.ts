import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { HomeStore } from '@marketplace/trust-safety/home/data-access';
import { STEPS } from '../bulk-decide-reports-steps';

/** One decision for many reports of the same thing. */
@Component({
  selector: 'trust-safety-bulk-decide-reports-page',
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
  templateUrl: './bulk-decide-reports-page.html',
})
export class BulkDecideReportsPage {
  private readonly store = inject(HomeStore);

  protected readonly flow = injectFormFlow(
    'trust-safety/home/bulk-decide-reports',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Bulk decide reports',
      description: 'One decision for many reports of the same thing.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('bulk-decide-reports', this.flow.answers()),
    );
  }
}
