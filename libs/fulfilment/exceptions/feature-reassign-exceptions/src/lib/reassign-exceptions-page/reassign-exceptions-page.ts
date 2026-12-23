import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ExceptionsStore } from '@marketplace/fulfilment/exceptions/data-access';
import { STEPS } from '../reassign-exceptions-steps';

/** Share the pile when somebody is away. */
@Component({
  selector: 'fulfilment-reassign-exceptions-page',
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
  templateUrl: './reassign-exceptions-page.html',
})
export class ReassignExceptionsPage {
  private readonly store = inject(ExceptionsStore);

  /** What it is about, from the address: `?caseId=demo:4`. */
  readonly caseId = input<string>();

  protected readonly flow = injectFormFlow(
    'fulfilment/exceptions/reassign-exceptions',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Reassign exceptions',
      description: 'Share the pile when somebody is away.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'reassign-exceptions',
        this.flow.answers(),
        this.caseId(),
      ),
    );
  }
}
