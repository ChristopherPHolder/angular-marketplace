import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { InterventionsStore } from '@marketplace/seller-relations/interventions/data-access';
import { STEPS } from '../lift-a-suspension-steps';

/** Reopen a shop once the cause is fixed. */
@Component({
  selector: 'seller-relations-lift-a-suspension-page',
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
  templateUrl: './lift-a-suspension-page.html',
})
export class LiftASuspensionPage {
  private readonly store = inject(InterventionsStore);

  /** What it is about, from the address: `?caseId=demo:4`. */
  readonly caseId = input<string>();

  protected readonly flow = injectFormFlow(
    'seller-relations/interventions/lift-a-suspension',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Lift a suspension',
      description: 'Reopen a shop once the cause is fixed.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('lift-a-suspension', this.flow.answers(), this.caseId()),
    );
  }
}
