import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { VisualStore } from '@marketplace/merchandising/visual/data-access';
import { STEPS } from '../compose-a-lookbook-steps';

/** Choose pictures and give them a thread. */
@Component({
  selector: 'merchandising-compose-a-lookbook-page',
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
  templateUrl: './compose-a-lookbook-page.html',
})
export class ComposeALookbookPage {
  private readonly store = inject(VisualStore);

  protected readonly flow = injectFormFlow(
    'merchandising/visual/compose-a-lookbook',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Compose a lookbook',
      description: 'Choose pictures and give them a thread.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('compose-a-lookbook', this.flow.answers()),
    );
  }
}
