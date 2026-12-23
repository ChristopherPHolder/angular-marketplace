import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { DispatchStore } from '@marketplace/field-service/dispatch/data-access';
import { STEPS } from '../assign-a-visit-steps';

/** Put a visit onto somebody's route. */
@Component({
  selector: 'field-service-assign-a-visit-page',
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
  templateUrl: './assign-a-visit-page.html',
})
export class AssignAVisitPage {
  private readonly store = inject(DispatchStore);

  protected readonly flow = injectFormFlow(
    'field-service/dispatch/assign-a-visit',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Assign a visit',
      description: 'Put a visit onto somebody’s route.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('assign-a-visit', this.flow.answers()),
    );
  }
}
