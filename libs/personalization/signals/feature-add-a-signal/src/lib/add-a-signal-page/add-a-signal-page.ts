import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { SignalsStore } from '@marketplace/personalization/signals/data-access';
import { STEPS } from '../add-a-signal-steps';

/** Name the behaviour and why it helps the visitor. */
@Component({
  selector: 'personalization-add-a-signal-page',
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
  templateUrl: './add-a-signal-page.html',
})
export class AddASignalPage {
  private readonly store = inject(SignalsStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'personalization/signals/add-a-signal',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'Add a signal',
      description: 'Name the behaviour and why it helps the visitor.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send('add-a-signal', this.flow.answers(), this.userId()),
    );
  }
}
