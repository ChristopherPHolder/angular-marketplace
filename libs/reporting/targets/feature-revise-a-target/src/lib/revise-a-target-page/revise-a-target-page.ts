import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { TargetsStore } from '@marketplace/reporting/targets/data-access';
import { STEPS } from '../revise-a-target-steps';

/** Change it openly, not quietly. */
@Component({
  selector: 'reporting-revise-a-target-page',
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
  templateUrl: './revise-a-target-page.html',
})
export class ReviseATargetPage {
  private readonly store = inject(TargetsStore);

  protected readonly flow = injectFormFlow(
    'reporting/targets/revise-a-target',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Revise a target',
      description: 'Change it openly, not quietly.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('revise-a-target', this.flow.answers()),
    );
  }
}
