import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { TemplatesStore } from '@marketplace/projects/templates/data-access';
import { STEPS } from '../start-from-a-template-steps';

/** Get a whole plan in one step. */
@Component({
  selector: 'projects-start-from-a-template-page',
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
  templateUrl: './start-from-a-template-page.html',
})
export class StartFromATemplatePage {
  private readonly store = inject(TemplatesStore);

  protected readonly flow = injectFormFlow(
    'projects/templates/start-from-a-template',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Start from a template',
      description: 'Get a whole plan in one step.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('start-from-a-template', this.flow.answers()),
    );
  }
}
