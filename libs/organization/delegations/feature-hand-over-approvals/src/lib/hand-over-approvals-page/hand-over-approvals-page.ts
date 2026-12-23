import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { DelegationsStore } from '@marketplace/organization/delegations/data-access';
import { STEPS } from '../hand-over-approvals-steps';

/** Choose who approves in your place. */
@Component({
  selector: 'organization-hand-over-approvals-page',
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
  templateUrl: './hand-over-approvals-page.html',
})
export class HandOverApprovalsPage {
  private readonly store = inject(DelegationsStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'organization/delegations/hand-over-approvals',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Hand over approvals',
      description: 'Choose who approves in your place.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'hand-over-approvals',
        this.flow.answers(),
        this.userId(),
      ),
    );
  }
}
