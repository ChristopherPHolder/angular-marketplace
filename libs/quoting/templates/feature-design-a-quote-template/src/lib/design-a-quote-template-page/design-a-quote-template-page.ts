import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { TemplatesStore } from '@marketplace/quoting/templates/data-access';
import { STEPS } from '../design-a-quote-template-steps';

/** Set how your offers look and read. */
@Component({
  selector: 'quoting-design-a-quote-template-page',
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
  templateUrl: './design-a-quote-template-page.html',
})
export class DesignAQuoteTemplatePage {
  private readonly store = inject(TemplatesStore);

  protected readonly flow = injectFormFlow(
    'quoting/templates/design-a-quote-template',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Design a quote template',
      description: 'Set how your offers look and read.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('design-a-quote-template', this.flow.answers()),
    );
  }
}
