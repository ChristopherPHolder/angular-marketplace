import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { PackagingFootprintStore } from '@marketplace/sustainability/packaging-footprint/data-access';
import { STEPS } from '../record-packaging-weights-steps';

/** Note what each material weighs. */
@Component({
  selector: 'sustainability-record-packaging-weights-page',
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
  templateUrl: './record-packaging-weights-page.html',
})
export class RecordPackagingWeightsPage {
  private readonly store = inject(PackagingFootprintStore);

  protected readonly flow = injectFormFlow(
    'sustainability/packaging-footprint/record-packaging-weights',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Record packaging weights',
      description: 'Note what each material weighs.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('record-packaging-weights', this.flow.answers()),
    );
  }
}
