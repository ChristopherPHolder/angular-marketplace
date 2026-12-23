import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { TemplatesStore } from '@marketplace/quoting/templates/data-access';
import { STEPS } from '../add-a-legal-block-steps';

/** Keep approved wording ready to insert. */
@Component({
  selector: 'quoting-add-a-legal-block-page',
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
  templateUrl: './add-a-legal-block-page.html',
})
export class AddALegalBlockPage {
  private readonly store = inject(TemplatesStore);

  protected readonly flow = injectFormFlow(
    'quoting/templates/add-a-legal-block',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Add a legal block',
      description: 'Keep approved wording ready to insert.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('add-a-legal-block', this.flow.answers()),
    );
  }
}
