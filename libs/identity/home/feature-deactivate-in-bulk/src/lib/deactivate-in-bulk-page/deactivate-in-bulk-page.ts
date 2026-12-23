import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { HomeStore } from '@marketplace/identity/home/data-access';
import { STEPS } from '../deactivate-in-bulk-steps';

/** Close many accounts when a team or contract ends. */
@Component({
  selector: 'identity-deactivate-in-bulk-page',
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
  templateUrl: './deactivate-in-bulk-page.html',
})
export class DeactivateInBulkPage {
  private readonly store = inject(HomeStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'identity/home/deactivate-in-bulk',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Deactivate in bulk',
      description: 'Close many accounts when a team or contract ends.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('deactivate-in-bulk', this.flow.answers(), this.userId()),
    );
  }
}
