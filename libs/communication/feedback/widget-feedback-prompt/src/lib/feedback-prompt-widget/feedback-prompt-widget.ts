import { Component, inject, signal } from '@angular/core';
import { FeedbackStore } from '@marketplace/communication/feedback/data-access';
import { Attempt } from '@marketplace/core/errors/util';
import { FormSuccess, SchemaForm } from '@marketplace/core/forms/ui';
import { FormValues } from '@marketplace/core/forms/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Alert } from '@marketplace/design-system/alert';
import {
  FeedbackPromptOptions,
  readFeedbackPromptOptions,
} from '../feedback-prompt-options';
import { FEEDBACK_PROMPT_QUESTIONS } from '../feedback-prompt-questions';

/** Asks what could be better, without getting in the way. */
@Component({
  selector: 'communication-feedback-prompt-widget',
  imports: [Alert, FormSuccess, SchemaForm, TextPipe],
  template: `@if (!label) {
      <h2>{{ options.title | text }}</h2>
    }
    @if (isSent()) {
      <core-form-success
        [heading]="options.thanks | text"
        (again)="isSent.set(false)"
      />
    } @else {
      <div class="view">
        <p>{{ options.text | text }}</p>
        <core-schema-form
          [schema]="questions"
          [submitLabel]="options.submit"
          [busy]="sending.isBusy()"
          (submitted)="send($event)"
        />
      </div>
      @if (sending.problem(); as problem) {
        <ds-alert tone="danger">{{ problem | text }}</ds-alert>
      }
    }`,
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
})
export class FeedbackPromptWidget {
  private readonly widget = injectWidget<FeedbackPromptOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(FeedbackStore);
  protected readonly options = readFeedbackPromptOptions(this.widget.options);
  protected readonly sending = new Attempt();
  protected readonly isSent = signal(false);

  protected async send(answers: FormValues): Promise<void> {
    this.isSent.set(
      await this.sending.run(() => this.store.send('feedback-prompt', answers)),
    );
  }
  protected readonly questions = FEEDBACK_PROMPT_QUESTIONS;
}
