import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { AccessToDataStore } from '@marketplace/reporting/access-to-data/data-access';
import { STEPS } from '../mask-a-column-steps';

/** Show the total without showing the person. */
@Component({
  selector: 'reporting-mask-a-column-page',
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
  templateUrl: './mask-a-column-page.html',
})
export class MaskAColumnPage {
  private readonly store = inject(AccessToDataStore);

  protected readonly flow = injectFormFlow(
    'reporting/access-to-data/mask-a-column',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Mask a column',
      description: 'Show the total without showing the person.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('mask-a-column', this.flow.answers()),
    );
  }
}
