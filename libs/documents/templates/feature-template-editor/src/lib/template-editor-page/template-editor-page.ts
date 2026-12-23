import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { TemplatesStore } from '@marketplace/documents/templates/data-access';
import { STEPS } from '../template-editor-steps';

/** Write it once, with blanks for what differs. */
@Component({
  selector: 'documents-template-editor-page',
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
  templateUrl: './template-editor-page.html',
})
export class TemplateEditorPage {
  private readonly store = inject(TemplatesStore);

  protected readonly flow = injectFormFlow(
    'documents/templates/template-editor',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Template editor',
      description: 'Write it once, with blanks for what differs.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('template-editor', this.flow.answers()),
    );
  }
}
