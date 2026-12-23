import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { SizingLocalizationStore } from '@marketplace/cross-border/sizing-localization/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../test-a-conversion-steps';

/** Try one size before buyers do. */
@Component({
  selector: 'cross-border-test-a-conversion-page',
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
  templateUrl: './test-a-conversion-page.html',
})
export class TestAConversionPage {
  private readonly store = inject(SizingLocalizationStore);

  protected readonly flow = injectFormFlow(
    'cross-border/sizing-localization/test-a-conversion',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Test a conversion',
      description: 'Try one size before buyers do.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('test-a-conversion', this.flow.answers()),
    );
  }
}
