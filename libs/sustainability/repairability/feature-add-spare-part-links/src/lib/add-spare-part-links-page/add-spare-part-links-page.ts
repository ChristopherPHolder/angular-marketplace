import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { RepairabilityStore } from '@marketplace/sustainability/repairability/data-access';
import { STEPS } from '../add-spare-part-links-steps';

/** Show where to get the part that breaks. */
@Component({
  selector: 'sustainability-add-spare-part-links-page',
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
  templateUrl: './add-spare-part-links-page.html',
})
export class AddSparePartLinksPage {
  private readonly store = inject(RepairabilityStore);

  protected readonly flow = injectFormFlow(
    'sustainability/repairability/add-spare-part-links',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Add spare part links',
      description: 'Show where to get the part that breaks.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('add-spare-part-links', this.flow.answers()),
    );
  }
}
