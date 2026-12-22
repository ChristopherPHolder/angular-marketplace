import { Component, computed, input, output } from '@angular/core';
import { FormFlow, FormValues } from '@marketplace/core/forms/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { Progress } from '@marketplace/design-system/progress';
import { FormReview } from '../form-review/form-review';
import { SchemaForm } from '../schema-form/schema-form';

/**
 * A form from its first question to sending it. One step is a plain form, several
 * are asked one after the other and looked over at the end:
 *
 * ```html
 * <core-form-flow [flow]="flow" submitLabel="Open the claim" (sent)="open()" />
 * ```
 *
 * `flow` comes from `injectFormFlow()`. Its `answers` are complete when `sent` fires.
 */
@Component({
  selector: 'core-form-flow',
  imports: [Alert, Button, FormReview, Progress, SchemaForm, TextPipe],
  templateUrl: './form-flow-view.html',
  styleUrl: './form-flow-view.scss',
})
export class FormFlowView {
  readonly flow = input.required<FormFlow>();
  /** In English: it goes through the market's texts. */
  readonly submitLabel = input.required<string>();
  readonly sent = output<void>();

  protected readonly hasSteps = computed(() => this.flow().steps.length > 1);

  protected submit(answers: FormValues): void {
    this.flow().next(answers);
    if (!this.hasSteps()) {
      this.flow().goTo(0);
      this.sent.emit();
    }
  }
}
