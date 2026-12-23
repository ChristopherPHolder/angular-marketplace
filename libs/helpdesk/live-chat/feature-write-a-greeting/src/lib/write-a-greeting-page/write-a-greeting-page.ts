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
import { STEPS } from '../write-a-greeting-steps';

/** The first words a visitor reads in the chat. */
@Component({
  selector: 'helpdesk-write-a-greeting-page',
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
  templateUrl: './write-a-greeting-page.html',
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
export class WriteAGreetingPage {
  private readonly store = inject(LiveChatStore);

  protected readonly kept = this.store.settings('write-a-greeting');

  protected readonly flow = injectFormFlow(
    'helpdesk/live-chat/write-a-greeting',
    STEPS,
    {
      start: () => (this.kept.hasValue() ? this.kept.value() : {}),
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Write a greeting',
      description: 'The first words a visitor reads in the chat.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(() =>
      this.store.keep('write-a-greeting', this.flow.answers()),
    );
  }
}
