import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { DispositionStore } from '@marketplace/returns-center/disposition/data-access';
import { STEPS } from '../send-to-a-liquidator-steps';

/** Clear what isn’t worth handling one by one. */
@Component({
  selector: 'returns-center-send-to-a-liquidator-page',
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
  templateUrl: './send-to-a-liquidator-page.html',
})
export class SendToALiquidatorPage {
  private readonly store = inject(DispositionStore);

  protected readonly flow = injectFormFlow(
    'returns-center/disposition/send-to-a-liquidator',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Send to a liquidator',
      description: 'Clear what isn’t worth handling one by one.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('send-to-a-liquidator', this.flow.answers()),
    );
  }
}
