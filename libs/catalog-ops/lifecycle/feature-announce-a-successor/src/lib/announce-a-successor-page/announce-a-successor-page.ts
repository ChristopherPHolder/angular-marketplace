import { Component, inject } from '@angular/core';
import { LifecycleStore } from '@marketplace/catalog-ops/lifecycle/data-access';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../announce-a-successor-steps';

/** Point people from the old model to the new one. */
@Component({
  selector: 'catalog-ops-announce-a-successor-page',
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
  templateUrl: './announce-a-successor-page.html',
})
export class AnnounceASuccessorPage {
  private readonly store = inject(LifecycleStore);

  protected readonly flow = injectFormFlow(
    'catalog-ops/lifecycle/announce-a-successor',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Announce a successor',
      description: 'Point people from the old model to the new one.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('announce-a-successor', this.flow.answers()),
    );
  }
}
