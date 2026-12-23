import { Component, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { TriggeredMessagesStore } from '@marketplace/personalization/triggered-messages/data-access';
import { STEPS } from '../set-sending-limits-steps';

/** Too many messages make people leave. */
@Component({
  selector: 'personalization-set-sending-limits-page',
  imports: [
    Alert,
    FormFlowView,
    LoadFailure,
    LoadingState,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './set-sending-limits-page.html',
  styles: `
    ds-loading-state {
      display: block;
      max-inline-size: 42rem;
    }
    ds-alert {
      margin-block-end: calc(var(--space) * 4);
    }
  `,
})
export class SetSendingLimitsPage {
  private readonly store = inject(TriggeredMessagesStore);

  protected readonly kept = this.store.settings('set-sending-limits');

  protected readonly flow = injectFormFlow(
    'personalization/triggered-messages/set-sending-limits',
    STEPS,
    {
      start: () => (this.kept.hasValue() ? this.kept.value() : {}),
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Set sending limits',
      description: 'Too many messages make people leave.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.keep('set-sending-limits', this.flow.answers()),
    );
  }
}
