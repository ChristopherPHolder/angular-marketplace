import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { GuaranteesStore } from '@marketplace/treasury/guarantees/data-access';
import { STEPS } from '../request-a-guarantee-steps';

/** Ask a bank to stand behind an obligation. */
@Component({
  selector: 'treasury-request-a-guarantee-page',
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
  templateUrl: './request-a-guarantee-page.html',
})
export class RequestAGuaranteePage {
  private readonly store = inject(GuaranteesStore);

  protected readonly flow = injectFormFlow(
    'treasury/guarantees/request-a-guarantee',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Request a guarantee',
      description: 'Ask a bank to stand behind an obligation.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('request-a-guarantee', this.flow.answers()),
    );
  }
}
