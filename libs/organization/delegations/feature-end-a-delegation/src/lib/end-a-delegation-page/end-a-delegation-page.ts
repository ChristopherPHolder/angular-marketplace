import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { DelegationsStore } from '@marketplace/organization/delegations/data-access';
import { STEPS } from '../end-a-delegation-steps';

/** Back early? Take your approvals back. */
@Component({
  selector: 'organization-end-a-delegation-page',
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
  templateUrl: './end-a-delegation-page.html',
})
export class EndADelegationPage {
  private readonly store = inject(DelegationsStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'organization/delegations/end-a-delegation',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'End a delegation',
      description: 'Back early? Take your approvals back.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('end-a-delegation', this.flow.answers(), this.userId()),
    );
  }
}
