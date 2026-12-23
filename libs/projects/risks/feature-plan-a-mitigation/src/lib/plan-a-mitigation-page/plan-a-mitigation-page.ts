import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { RisksStore } from '@marketplace/projects/risks/data-access';
import { STEPS } from '../plan-a-mitigation-steps';

/** Set out what you will do to lower a risk. */
@Component({
  selector: 'projects-plan-a-mitigation-page',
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
  templateUrl: './plan-a-mitigation-page.html',
})
export class PlanAMitigationPage {
  private readonly store = inject(RisksStore);

  /** What it is about, from the address: `?caseId=demo:4`. */
  readonly caseId = input<string>();

  protected readonly flow = injectFormFlow(
    'projects/risks/plan-a-mitigation',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Plan a mitigation',
      description: 'Set out what you will do to lower a risk.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('plan-a-mitigation', this.flow.answers(), this.caseId()),
    );
  }
}
