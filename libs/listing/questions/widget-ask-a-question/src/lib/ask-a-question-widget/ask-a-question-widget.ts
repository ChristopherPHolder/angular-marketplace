import { Component, inject, signal } from '@angular/core';
import { Attempt } from '@marketplace/core/errors/util';
import { FormSuccess, SchemaForm } from '@marketplace/core/forms/ui';
import { FormValues } from '@marketplace/core/forms/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Session } from '@marketplace/core/session/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Alert } from '@marketplace/design-system/alert';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { QuestionsStore } from '@marketplace/listing/questions/data-access';
import {
  AskAQuestionOptions,
  readAskAQuestionOptions,
} from '../ask-a-question-options';
import { ASK_AQUESTION_QUESTIONS } from '../ask-a-question-questions';

/** A question to the seller, which others can read with its answer. */
@Component({
  selector: 'listing-ask-a-question-widget',
  imports: [Alert, EmptyState, FormSuccess, SchemaForm, TextPipe],
  templateUrl: './ask-a-question-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
    .view {
      display: grid;
      gap: calc(var(--space) * 5);
    }
    p {
      margin: 0;
      text-wrap: pretty;
    }
    @container (width >= 44rem) {
      .view {
        grid-template-columns: 2fr 3fr;
      }
    }
  `,
  host: { '[hidden]': `options.whenEmpty === 'hide' && (!listingId)` },
})
export class AskAQuestionWidget {
  private readonly widget = injectWidget<AskAQuestionOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(QuestionsStore);
  private readonly session = inject(Session);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly options = readAskAQuestionOptions(this.widget.options);
  protected readonly sending = new Attempt();
  protected readonly isSent = signal(false);

  protected async send(answers: FormValues): Promise<void> {
    this.isSent.set(
      await this.sending.run(() =>
        this.store.ask({
          text: String(answers['text']),
          listingId: this.listingId ?? '',
          askedById: this.session.user()?.id ?? '',
        }),
      ),
    );
  }
  protected readonly questions = ASK_AQUESTION_QUESTIONS;
}
