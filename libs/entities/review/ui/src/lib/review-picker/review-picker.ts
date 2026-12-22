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
import { Review, reviewTitle } from '@marketplace/entities/review/model';

import type { FormValueControl } from '@angular/forms/signals';
import { ReviewLabel } from '../review-label/review-label';

/** Chooses one of several reviews by typing. A form control: its value is the id, or empty.
 * With `remote`, load others when `searched` says what was typed. */
@Component({
  selector: 'entity-review-picker',
  imports: [Combobox, ReviewLabel, TextPipe],
  templateUrl: './review-picker.html',
  styleUrl: './review-picker.scss',
})
export class ReviewPicker implements FormValueControl<string> {
  readonly reviews = input.required<readonly Review[]>();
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
    this.reviews().map((review) => ({
      value: review.id,
      label: reviewTitle(review),
      hint: review.authorName,
    })),
  );
  protected readonly chosen = computed(() =>
    this.reviews().find(({ id }) => id === this.value()),
  );
}
