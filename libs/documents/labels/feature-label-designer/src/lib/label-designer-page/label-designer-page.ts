import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { LabelsStore } from '@marketplace/documents/labels/data-access';
import { STEPS } from '../label-designer-steps';

/** The size of one label, and what stands on it. */
@Component({
  selector: 'documents-label-designer-page',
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
  templateUrl: './label-designer-page.html',
})
export class LabelDesignerPage {
  private readonly store = inject(LabelsStore);

  protected readonly flow = injectFormFlow(
    'documents/labels/label-designer',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Label designer',
      description: 'The size of one label, and what stands on it.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('label-designer', this.flow.answers()),
    );
  }
}
