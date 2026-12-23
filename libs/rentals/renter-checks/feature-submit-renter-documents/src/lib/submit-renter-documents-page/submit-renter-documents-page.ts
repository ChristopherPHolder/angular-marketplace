import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { RenterChecksStore } from '@marketplace/rentals/renter-checks/data-access';
import { STEPS } from '../submit-renter-documents-steps';

/** Send your licence and address once, and rent without delay. */
@Component({
  selector: 'rentals-submit-renter-documents-page',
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
  templateUrl: './submit-renter-documents-page.html',
})
export class SubmitRenterDocumentsPage {
  private readonly store = inject(RenterChecksStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'rentals/renter-checks/submit-renter-documents',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Submit renter documents',
      description:
        'Send your licence and address once, and rent without delay.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'submit-renter-documents',
        this.flow.answers(),
        this.userId(),
      ),
    );
  }
}
