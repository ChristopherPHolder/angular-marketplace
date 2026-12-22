import { Component, inject, signal } from '@angular/core';
import { Attempt } from '@marketplace/core/errors/util';
import { FormSuccess } from '@marketplace/core/forms/ui';
import { FormValues } from '@marketplace/core/forms/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Session } from '@marketplace/core/session/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Alert } from '@marketplace/design-system/alert';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { QuestionsStore } from '@marketplace/listing/questions/data-access';
import { AskAQuestionCompact } from '../ask-a-question-compact/ask-a-question-compact';
import { AskAQuestionFull } from '../ask-a-question-full/ask-a-question-full';
import { AskAQuestionOneLine } from '../ask-a-question-one-line/ask-a-question-one-line';
import {
  AskAQuestionOptions,
  readAskAQuestionOptions,
} from '../ask-a-question-options';
import { AskAQuestionPanel } from '../ask-a-question-panel/ask-a-question-panel';
import { AskAQuestionSkeleton } from '../ask-a-question-skeleton/ask-a-question-skeleton';
import { AskAQuestionSteps } from '../ask-a-question-steps/ask-a-question-steps';

/** A question to the seller, which others can read with its answer. */
@Component({
  selector: 'listing-ask-a-question-widget',
  imports: [
    Alert,
    AskAQuestionCompact,
    AskAQuestionFull,
    AskAQuestionOneLine,
    AskAQuestionPanel,
    AskAQuestionSkeleton,
    AskAQuestionSteps,
    EmptyState,
    FormSuccess,
    TextPipe,
  ],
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
  `,
  host: { '[hidden]': `options.whenEmpty === 'hide' && (!listingId)` },
})
export class AskAQuestionWidget {
  private readonly widget = injectWidget<AskAQuestionOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(QuestionsStore);
  private readonly session = inject(Session);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'full';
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
}
