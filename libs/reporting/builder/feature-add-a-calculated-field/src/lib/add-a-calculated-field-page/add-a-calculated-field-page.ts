import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { BuilderStore } from '@marketplace/reporting/builder/data-access';
import { STEPS } from '../add-a-calculated-field-steps';

/** Margin, share or change: make your own column. */
@Component({
  selector: 'reporting-add-a-calculated-field-page',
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
  templateUrl: './add-a-calculated-field-page.html',
})
export class AddACalculatedFieldPage {
  private readonly store = inject(BuilderStore);

  protected readonly flow = injectFormFlow(
    'reporting/builder/add-a-calculated-field',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Add a calculated field',
      description: 'Margin, share or change: make your own column.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('add-a-calculated-field', this.flow.answers()),
    );
  }
}
