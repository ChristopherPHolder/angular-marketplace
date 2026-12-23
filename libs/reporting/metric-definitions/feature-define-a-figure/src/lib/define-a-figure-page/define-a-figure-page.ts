import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { MetricDefinitionsStore } from '@marketplace/reporting/metric-definitions/data-access';
import { STEPS } from '../define-a-figure-steps';

/** Write down what counts, so two reports agree. */
@Component({
  selector: 'reporting-define-a-figure-page',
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
  templateUrl: './define-a-figure-page.html',
})
export class DefineAFigurePage {
  private readonly store = inject(MetricDefinitionsStore);

  protected readonly flow = injectFormFlow(
    'reporting/metric-definitions/define-a-figure',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Define a figure',
      description: 'Write down what counts, so two reports agree.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('define-a-figure', this.flow.answers()),
    );
  }
}
