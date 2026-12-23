import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { VendorsOnProjectsStore } from '@marketplace/projects/vendors-on-projects/data-access';
import { STEPS } from '../accept-a-deliverable-steps';

/** Confirm that what you ordered has arrived and works. */
@Component({
  selector: 'projects-accept-a-deliverable-page',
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
  templateUrl: './accept-a-deliverable-page.html',
})
export class AcceptADeliverablePage {
  private readonly store = inject(VendorsOnProjectsStore);

  protected readonly flow = injectFormFlow(
    'projects/vendors-on-projects/accept-a-deliverable',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Accept a deliverable',
      description: 'Confirm that what you ordered has arrived and works.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('accept-a-deliverable', this.flow.answers()),
    );
  }
}
