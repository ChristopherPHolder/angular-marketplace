import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { RepairabilityStore } from '@marketplace/sustainability/repairability/data-access';
import { STEPS } from '../publish-repair-information-steps';

/** Share how to fix a product. */
@Component({
  selector: 'sustainability-publish-repair-information-page',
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
  templateUrl: './publish-repair-information-page.html',
})
export class PublishRepairInformationPage {
  private readonly store = inject(RepairabilityStore);

  protected readonly flow = injectFormFlow(
    'sustainability/repairability/publish-repair-information',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Publish repair information',
      description: 'Share how to fix a product.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('publish-repair-information', this.flow.answers()),
    );
  }
}
