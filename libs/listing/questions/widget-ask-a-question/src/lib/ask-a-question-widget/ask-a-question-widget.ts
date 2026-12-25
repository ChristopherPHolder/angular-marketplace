import { Component, inject } from '@angular/core';
import { FormValues } from '@marketplace/core/forms/util';
import { Session } from '@marketplace/core/session/util';
import { WidgetForm } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { QuestionsStore } from '@marketplace/listing/questions/data-access';
import {
  AskAQuestionOptions,
  readAskAQuestionOptions,
} from '../ask-a-question-options';
import { ASK_AQUESTION_QUESTIONS } from '../ask-a-question-questions';

/** A question to the seller, which others can read with its answer. */
@Component({
  selector: 'listing-ask-a-question-widget',
  imports: [WidgetForm],
  template: `
    <core-widget-form
      [options]="options"
      [questions]="questions"
      [send]="send"
      [hasHeading]="!label"
      [isMissing]="!listingId"
    />
  `,
})
export class AskAQuestionWidget {
  private readonly widget = injectWidget<AskAQuestionOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(QuestionsStore);
  private readonly session = inject(Session);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly options = readAskAQuestionOptions(this.widget.options);

  protected readonly send = (answers: FormValues) =>
    this.store.add({
      text: String(answers['text']),
      listingId: this.listingId ?? '',
      askedById: this.session.user()?.id ?? '',
    });
  protected readonly questions = ASK_AQUESTION_QUESTIONS;
}
