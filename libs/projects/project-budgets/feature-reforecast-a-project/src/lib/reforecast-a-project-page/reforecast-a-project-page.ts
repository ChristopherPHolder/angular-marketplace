import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ProjectBudgetsStore } from '@marketplace/projects/project-budgets/data-access';
import { STEPS } from '../reforecast-a-project-steps';

/** Say what you now expect to spend in all. */
@Component({
  selector: 'projects-reforecast-a-project-page',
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
  templateUrl: './reforecast-a-project-page.html',
})
export class ReforecastAProjectPage {
  private readonly store = inject(ProjectBudgetsStore);

  protected readonly flow = injectFormFlow(
    'projects/project-budgets/reforecast-a-project',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Reforecast a project',
      description: 'Say what you now expect to spend in all.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('reforecast-a-project', this.flow.answers()),
    );
  }
}
