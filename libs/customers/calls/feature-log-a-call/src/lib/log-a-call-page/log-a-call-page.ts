import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { CallsStore } from '@marketplace/customers/calls/data-access';
import { Button } from '@marketplace/design-system/button';
import { STEPS } from '../log-a-call-steps';

/** Write it down while you still remember. */
@Component({
  selector: 'customers-log-a-call-page',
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
  templateUrl: './log-a-call-page.html',
})
export class LogACallPage {
  private readonly store = inject(CallsStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow('customers/calls/log-a-call', STEPS);

  constructor() {
    describePage(() => ({
      title: 'Log a call',
      description: 'Write it down while you still remember.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('log-a-call', this.flow.answers(), this.userId()),
    );
  }
}
