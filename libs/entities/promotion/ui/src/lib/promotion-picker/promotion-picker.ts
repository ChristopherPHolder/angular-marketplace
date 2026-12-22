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
import {
  Promotion,
  promotionTitle,
} from '@marketplace/entities/promotion/model';

import type { FormValueControl } from '@angular/forms/signals';
import { PromotionLabel } from '../promotion-label/promotion-label';

/** Chooses one of several promotions by typing. A form control: its value is the id, or empty.
 * With `remote`, load others when `searched` says what was typed. */
@Component({
  selector: 'entity-promotion-picker',
  imports: [Combobox, PromotionLabel, TextPipe],
  templateUrl: './promotion-picker.html',
  styleUrl: './promotion-picker.scss',
})
export class PromotionPicker implements FormValueControl<string> {
  readonly promotions = input.required<readonly Promotion[]>();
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
    this.promotions().map((promotion) => ({
      value: promotion.id,
      label: promotionTitle(promotion),
      hint: promotion.code,
    })),
  );
  protected readonly chosen = computed(() =>
    this.promotions().find(({ id }) => id === this.value()),
  );
}
