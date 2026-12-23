import { Component, inject } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { LiveChatStore } from '@marketplace/helpdesk/live-chat/data-access';
import { STEPS } from '../configure-chat-hours-steps';

/** Show the chat only when somebody is there to answer. */
@Component({
  selector: 'helpdesk-configure-chat-hours-page',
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
  templateUrl: './configure-chat-hours-page.html',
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
export class ConfigureChatHoursPage {
  private readonly store = inject(LiveChatStore);

  protected readonly kept = this.store.settings('configure-chat-hours');

  protected readonly flow = injectFormFlow(
    'helpdesk/live-chat/configure-chat-hours',
    STEPS,
    {
      start: () => (this.kept.hasValue() ? this.kept.value() : {}),
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Configure chat hours',
      description: 'Show the chat only when somebody is there to answer.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.keep('configure-chat-hours', this.flow.answers()),
    );
  }
}
