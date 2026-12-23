import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { LessonsStore } from '@marketplace/projects/lessons/data-access';
import { STEPS } from '../propose-an-improvement-steps';

/** Turn a lesson into a change to how we work. */
@Component({
  selector: 'projects-propose-an-improvement-page',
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
  templateUrl: './propose-an-improvement-page.html',
})
export class ProposeAnImprovementPage {
  private readonly store = inject(LessonsStore);

  protected readonly flow = injectFormFlow(
    'projects/lessons/propose-an-improvement',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Propose an improvement',
      description: 'Turn a lesson into a change to how we work.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('propose-an-improvement', this.flow.answers()),
    );
  }
}
