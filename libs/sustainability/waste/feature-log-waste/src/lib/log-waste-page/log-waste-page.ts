import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { WasteStore } from '@marketplace/sustainability/waste/data-access';
import { STEPS } from '../log-waste-steps';

/** Weigh it before it leaves. */
@Component({
  selector: 'sustainability-log-waste-page',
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
  templateUrl: './log-waste-page.html',
})
export class LogWastePage {
  private readonly store = inject(WasteStore);

  protected readonly flow = injectFormFlow(
    'sustainability/waste/log-waste',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Log waste',
      description: 'Weigh it before it leaves.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('log-waste', this.flow.answers()),
    );
  }
}
