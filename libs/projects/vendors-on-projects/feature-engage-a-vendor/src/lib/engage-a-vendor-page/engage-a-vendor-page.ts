import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { VendorsOnProjectsStore } from '@marketplace/projects/vendors-on-projects/data-access';
import { STEPS } from '../engage-a-vendor-steps';

/** Bring in a firm for a piece of a project. */
@Component({
  selector: 'projects-engage-a-vendor-page',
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
  templateUrl: './engage-a-vendor-page.html',
})
export class EngageAVendorPage {
  private readonly store = inject(VendorsOnProjectsStore);

  protected readonly flow = injectFormFlow(
    'projects/vendors-on-projects/engage-a-vendor',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Engage a vendor',
      description: 'Bring in a firm for a piece of a project.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('engage-a-vendor', this.flow.answers()),
    );
  }
}
