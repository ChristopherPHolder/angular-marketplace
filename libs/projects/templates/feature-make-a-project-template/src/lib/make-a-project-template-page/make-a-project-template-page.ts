import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { TemplatesStore } from '@marketplace/projects/templates/data-access';
import { STEPS } from '../make-a-project-template-steps';

/** Turn a project that went well into a pattern. */
@Component({
  selector: 'projects-make-a-project-template-page',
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
  templateUrl: './make-a-project-template-page.html',
})
export class MakeAProjectTemplatePage {
  private readonly store = inject(TemplatesStore);

  protected readonly flow = injectFormFlow(
    'projects/templates/make-a-project-template',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Make a project template',
      description: 'Turn a project that went well into a pattern.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('make-a-project-template', this.flow.answers()),
    );
  }
}
