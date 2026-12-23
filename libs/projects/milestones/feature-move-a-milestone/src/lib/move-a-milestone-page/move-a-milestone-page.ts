import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { MilestonesStore } from '@marketplace/projects/milestones/data-access';
import { STEPS } from '../move-a-milestone-steps';

/** Change a date openly, and say why. */
@Component({
  selector: 'projects-move-a-milestone-page',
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
  templateUrl: './move-a-milestone-page.html',
})
export class MoveAMilestonePage {
  private readonly store = inject(MilestonesStore);

  protected readonly flow = injectFormFlow(
    'projects/milestones/move-a-milestone',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Move a milestone',
      description: 'Change a date openly, and say why.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('move-a-milestone', this.flow.answers()),
    );
  }
}
