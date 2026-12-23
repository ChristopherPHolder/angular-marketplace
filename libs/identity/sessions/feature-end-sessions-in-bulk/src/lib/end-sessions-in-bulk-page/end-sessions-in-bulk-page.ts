import { Component, inject, input } from '@angular/core';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView, FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { SessionsStore } from '@marketplace/identity/sessions/data-access';
import { STEPS } from '../end-sessions-in-bulk-steps';

/** After a leak, make everybody prove who they are. */
@Component({
  selector: 'identity-end-sessions-in-bulk-page',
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
  templateUrl: './end-sessions-in-bulk-page.html',
})
export class EndSessionsInBulkPage {
  private readonly store = inject(SessionsStore);

  /** What it is about, from the address: `?userId=demo:4`. */
  readonly userId = input<string>();

  protected readonly flow = injectFormFlow(
    'identity/sessions/end-sessions-in-bulk',
    STEPS,
  );

  constructor() {
    describePage(() => ({
      title: 'End sessions in bulk',
      description: 'After a leak, make everybody prove who they are.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.send(
        'end-sessions-in-bulk',
        this.flow.answers(),
        this.userId(),
      ),
    );
  }
}
