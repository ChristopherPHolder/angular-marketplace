import { Component, inject } from '@angular/core';
import { QuestionnairesStore } from '@marketplace/blocks/questionnaires/data-access';
import { FormValues } from '@marketplace/core/forms/util';
import { WidgetForm } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { PollOptions, readPollOptions } from '../poll-options';
import { POLL_QUESTIONS } from '../poll-questions';

/** One question with a few answers to pick from. */
@Component({
  selector: 'blocks-poll-widget',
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
export class PollWidget {
  private readonly widget = injectWidget<PollOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(QuestionnairesStore);
  protected readonly options = readPollOptions(this.widget.options);

  protected readonly send = (answers: FormValues) =>
    this.store.send('poll', answers);
  protected readonly questions = POLL_QUESTIONS;
}
