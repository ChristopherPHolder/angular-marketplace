import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { MetricDefinitionsStore } from '@marketplace/reporting/metric-definitions/data-access';
import { STEPS } from '../propose-a-change-to-a-figure-steps';

/** A changed definition changes history, so explain it. */
@Component({
  selector: 'reporting-propose-a-change-to-a-figure-page',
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
  templateUrl: './propose-a-change-to-a-figure-page.html',
})
export class ProposeAChangeToAFigurePage {
  private readonly store = inject(MetricDefinitionsStore);

  protected readonly flow = injectFormFlow(
    'reporting/metric-definitions/propose-a-change-to-a-figure',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Propose a change to a figure',
      description: 'A changed definition changes history, so explain it.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('propose-a-change-to-a-figure', this.flow.answers()),
    );
  }
}
