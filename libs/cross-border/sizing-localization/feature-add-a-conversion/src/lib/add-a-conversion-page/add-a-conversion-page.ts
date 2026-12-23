import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { SizingLocalizationStore } from '@marketplace/cross-border/sizing-localization/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../add-a-conversion-steps';

/** So a medium there is a medium here. */
@Component({
  selector: 'cross-border-add-a-conversion-page',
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
  templateUrl: './add-a-conversion-page.html',
})
export class AddAConversionPage {
  private readonly store = inject(SizingLocalizationStore);

  protected readonly flow = injectFormFlow(
    'cross-border/sizing-localization/add-a-conversion',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Add a conversion',
      description: 'So a medium there is a medium here.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('add-a-conversion', this.flow.answers()),
    );
  }
}
