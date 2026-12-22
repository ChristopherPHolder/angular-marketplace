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
import { Category, categoryTitle } from '@marketplace/entities/category/model';

import type { FormValueControl } from '@angular/forms/signals';
import { CategoryLabel } from '../category-label/category-label';

/** Chooses one of several categories by typing. A form control: its value is the id, or empty.
 * With `remote`, load others when `searched` says what was typed. */
@Component({
  selector: 'entity-category-picker',
  imports: [CategoryLabel, Combobox, TextPipe],
  templateUrl: './category-picker.html',
  styleUrl: './category-picker.scss',
})
export class CategoryPicker implements FormValueControl<string> {
  readonly categories = input.required<readonly Category[]>();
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
    this.categories().map((category) => ({
      value: category.id,
      label: categoryTitle(category),
      hint: category.path,
    })),
  );
  protected readonly chosen = computed(() =>
    this.categories().find(({ id }) => id === this.value()),
  );
}
