import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { TemplatesStore } from '@marketplace/documents/templates/data-access';
import { STEPS } from '../fill-in-a-template-steps';

/** Answer a few questions, and the paper writes itself. */
@Component({
  selector: 'documents-fill-in-a-template-page',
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
  templateUrl: './fill-in-a-template-page.html',
})
export class FillInATemplatePage {
  private readonly store = inject(TemplatesStore);

  protected readonly flow = injectFormFlow(
    'documents/templates/fill-in-a-template',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Fill in a template',
      description: 'Answer a few questions, and the paper writes itself.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('fill-in-a-template', this.flow.answers()),
    );
  }
}
