import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Progress } from '@marketplace/design-system/progress';
import { Form, shareWhoFinished } from '@marketplace/entities/form/model';

/** What people look for in a form. Every larger view has it in it. */
@Component({
  selector: 'entity-form-highlight',
  imports: [Progress, TextPipe],
  templateUrl: './form-highlight.html',
  styleUrl: './form-highlight.scss',
})
export class FormHighlight {
  readonly form = input.required<Form>();

  protected readonly share = computed(() => shareWhoFinished(this.form()));
}
