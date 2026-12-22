import { Component, input, output } from '@angular/core';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormValues } from '@marketplace/core/forms/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Card } from '@marketplace/design-system/card';
import { AskAQuestionOptions } from '../ask-a-question-options';
import { ASK_AQUESTION_QUESTIONS } from '../ask-a-question-questions';

/** In a box of its own, to stand beside something else. */
@Component({
  selector: 'listing-ask-a-question-panel',
  imports: [Card, SchemaForm, TextPipe],
  template: `<ds-card variant="raised">
    <p>{{ options().text | text }}</p>
    <core-schema-form
      [schema]="questions"
      [submitLabel]="options().submit"
      [busy]="busy()"
      (submitted)="submitted.emit($event)"
    />
  </ds-card>`,
  styles: `
    :host {
      display: block;
      max-inline-size: 30rem;
    }
    p {
      margin: 0 0 calc(var(--space) * 4);
      color: var(--color-text-muted);
    }
  `,
})
export class AskAQuestionPanel {
  readonly options = input.required<AskAQuestionOptions>();
  readonly busy = input.required<boolean>();
  readonly submitted = output<FormValues>();

  protected readonly questions = ASK_AQUESTION_QUESTIONS;
}
