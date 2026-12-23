import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { HomeStore } from '@marketplace/quoting/home/data-access';
import { STEPS } from '../duplicate-a-quote-steps';

/** Reuse an offer that already worked. */
@Component({
  selector: 'quoting-duplicate-a-quote-page',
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
  templateUrl: './duplicate-a-quote-page.html',
})
export class DuplicateAQuotePage {
  private readonly store = inject(HomeStore);

  protected readonly flow = injectFormFlow(
    'quoting/home/duplicate-a-quote',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Duplicate a quote',
      description: 'Reuse an offer that already worked.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('duplicate-a-quote', this.flow.answers()),
    );
  }
}
