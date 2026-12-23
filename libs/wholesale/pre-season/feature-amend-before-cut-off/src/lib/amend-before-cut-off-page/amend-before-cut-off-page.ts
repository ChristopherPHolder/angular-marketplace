import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { PreSeasonStore } from '@marketplace/wholesale/pre-season/data-access';
import { STEPS } from '../amend-before-cut-off-steps';

/** Quantities can move until production starts. */
@Component({
  selector: 'wholesale-amend-before-cut-off-page',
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
  templateUrl: './amend-before-cut-off-page.html',
})
export class AmendBeforeCutOffPage {
  private readonly store = inject(PreSeasonStore);

  /** What it is about, from the address: `?orderId=demo:4`. */
  readonly orderId = input<string>();

  protected readonly flow = injectFormFlow(
    'wholesale/pre-season/amend-before-cut-off',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Amend before cut-off',
      description: 'Quantities can move until production starts.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'amend-before-cut-off',
        this.flow.answers(),
        this.orderId(),
      ),
    );
  }
}
