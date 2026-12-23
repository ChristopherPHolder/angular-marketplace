import { Component, inject } from '@angular/core';
import { EmailsStore } from '@marketplace/content/emails/data-access';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { injectFormFlow } from '@marketplace/core/forms/data-access';
import { FormFlowView } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { STEPS } from '../email-editor-steps';
import {
  messageTemplateAnswers,
  messageTemplateChangesFrom,
} from '../message-template-answers';

/** Change the words, and see the subject as readers will. */
@Component({
  selector: 'content-email-editor-page',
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
  templateUrl: './email-editor-page.html',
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
export class EmailEditorPage {
  private readonly store = inject(EmailsStore);

  protected readonly id = injectRouteId();

  protected readonly messageTemplate = this.store.one(this.id);
  protected readonly flow = injectFormFlow(
    'content/emails/email-editor',
    STEPS,
    {
      start: () =>
        this.messageTemplate.hasValue()
          ? messageTemplateAnswers(this.messageTemplate.value())
          : {},
    },
  );

  constructor() {
    describePage(() => ({
      title: 'Email editor',
      description: 'Change the words, and see the subject as readers will.',
      isPrivate: true,
    }));
  }

  protected send(): Promise<boolean> {
    return this.flow.send(async () => {
      const changes = messageTemplateChangesFrom(this.flow.answers());
      this.messageTemplate.set(await this.store.change(this.id(), changes));
    });
  }
}
