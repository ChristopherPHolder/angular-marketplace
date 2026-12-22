import {
  Component,
  booleanAttribute,
  computed,
  input,
  model,
  output,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Combobox } from '@marketplace/design-system/combobox';
import { Question, questionTitle } from '@marketplace/entities/question/model';

import type { FormValueControl } from '@angular/forms/signals';
import { QuestionLabel } from '../question-label/question-label';

/** Chooses one of several questions by typing. A form control: its value is the id, or empty.
 * With `remote`, load others when `searched` says what was typed. */
@Component({
  selector: 'entity-question-picker',
  imports: [Combobox, QuestionLabel, TextPipe],
  templateUrl: './question-picker.html',
  styleUrl: './question-picker.scss',
})
export class QuestionPicker implements FormValueControl<string> {
  readonly questions = input.required<readonly Question[]>();
  /** The id of the chosen one. */
  readonly value = model('');
  /** Names the field where there is no `ds-form-field` around it. */
  readonly label = input('');
  readonly remote = input(false, { transform: booleanAttribute });
  readonly loading = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly required = input(false, { transform: booleanAttribute });
  readonly invalid = input(false, { transform: booleanAttribute });
  readonly touch = output<void>();
  readonly searched = output<string>();

  protected readonly options = computed(() =>
    this.questions().map((question) => ({
      value: question.id,
      label: questionTitle(question),
      hint: question.askedByName,
    })),
  );
  protected readonly chosen = computed(() =>
    this.questions().find(({ id }) => id === this.value()),
  );
}
