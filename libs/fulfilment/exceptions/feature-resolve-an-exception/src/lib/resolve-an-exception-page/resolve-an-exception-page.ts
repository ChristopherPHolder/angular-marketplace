import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { ExceptionsStore } from '@marketplace/fulfilment/exceptions/data-access';
import { STEPS } from '../resolve-an-exception-steps';

/** Say what you did, so it happens less. */
@Component({
  selector: 'fulfilment-resolve-an-exception-page',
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
  templateUrl: './resolve-an-exception-page.html',
})
export class ResolveAnExceptionPage {
  private readonly store = inject(ExceptionsStore);

  /** What it is about, from the address: `?caseId=demo:4`. */
  readonly caseId = input<string>();

  protected readonly flow = injectFormFlow(
    'fulfilment/exceptions/resolve-an-exception',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Resolve an exception',
      description: 'Say what you did, so it happens less.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'resolve-an-exception',
        this.flow.answers(),
        this.caseId(),
      ),
    );
  }
}
