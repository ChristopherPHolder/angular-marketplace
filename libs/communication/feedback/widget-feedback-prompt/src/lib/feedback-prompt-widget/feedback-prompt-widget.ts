import { Component, inject } from '@angular/core';
import { FeedbackStore } from '@marketplace/communication/feedback/data-access';
import { FormValues } from '@marketplace/core/forms/util';
import { WidgetForm } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  FeedbackPromptOptions,
  readFeedbackPromptOptions,
} from '../feedback-prompt-options';
import { FEEDBACK_PROMPT_QUESTIONS } from '../feedback-prompt-questions';

/** Asks what could be better, without getting in the way. */
@Component({
  selector: 'communication-feedback-prompt-widget',
  imports: [WidgetForm],
  template: `
    <core-widget-form
      [options]="options"
      [questions]="questions"
      [send]="send"
      [hasHeading]="!label"
    />
  `,
})
export class FeedbackPromptWidget {
  private readonly widget = injectWidget<FeedbackPromptOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(FeedbackStore);
  protected readonly options = readFeedbackPromptOptions(this.widget.options);

  protected readonly send = (answers: FormValues) =>
    this.store.send('feedback-prompt', answers);
  protected readonly questions = FEEDBACK_PROMPT_QUESTIONS;
}
