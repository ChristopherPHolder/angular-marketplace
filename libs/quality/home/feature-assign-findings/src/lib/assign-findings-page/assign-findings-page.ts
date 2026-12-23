import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { HomeStore } from '@marketplace/quality/home/data-access';
import { STEPS } from '../assign-findings-steps';

/** Give each finding to a person. */
@Component({
  selector: 'quality-assign-findings-page',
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
  templateUrl: './assign-findings-page.html',
})
export class AssignFindingsPage {
  private readonly store = inject(HomeStore);

  protected readonly flow = injectFormFlow(
    'quality/home/assign-findings',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Assign findings',
      description: 'Give each finding to a person.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('assign-findings', this.flow.answers()),
    );
  }
}
