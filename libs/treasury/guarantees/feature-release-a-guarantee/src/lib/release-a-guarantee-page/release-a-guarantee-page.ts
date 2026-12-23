import { Component, inject } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { GuaranteesStore } from '@marketplace/treasury/guarantees/data-access';
import { STEPS } from '../release-a-guarantee-steps';

/** The obligation is met, so close it. */
@Component({
  selector: 'treasury-release-a-guarantee-page',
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
  templateUrl: './release-a-guarantee-page.html',
})
export class ReleaseAGuaranteePage {
  private readonly store = inject(GuaranteesStore);

  protected readonly flow = injectFormFlow(
    'treasury/guarantees/release-a-guarantee',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Release a guarantee',
      description: 'The obligation is met, so close it.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('release-a-guarantee', this.flow.answers()),
    );
  }
}
