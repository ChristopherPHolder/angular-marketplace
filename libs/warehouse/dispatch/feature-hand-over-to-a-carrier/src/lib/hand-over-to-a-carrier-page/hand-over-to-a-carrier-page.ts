import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { DispatchStore } from '@marketplace/warehouse/dispatch/data-access';
import { STEPS } from '../hand-over-to-a-carrier-steps';

/** Count the parcels together with the driver. */
@Component({
  selector: 'warehouse-hand-over-to-a-carrier-page',
  imports: [FormFlowView, FormSuccess, PageHeading, PageLayout, Slot],
  templateUrl: './hand-over-to-a-carrier-page.html',
})
export class HandOverToACarrierPage {
  private readonly store = inject(DispatchStore);

  protected readonly flow = injectFormFlow(
    'warehouse/dispatch/hand-over-to-a-carrier',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Hand over to a carrier',
      description: 'Count the parcels together with the driver.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('hand-over-to-a-carrier', this.flow.answers()),
    );
  }
}
