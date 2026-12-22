import { Directive, computed, inject, input } from '@angular/core';
import { VariantPicker } from '../variant-picker/variant-picker';

/**
 * One value to pick, inside `[interactionPickingVariant]`:
 * `<button interactionVariantOption="size" value="M">M</button>`. It styles
 * `[aria-pressed='true']`, `[data-state='sold-out']` and `[data-state='other']`.
 *
 * All of them can be pressed. What is sold out may still be worth a look or a
 * message when it is back.
 */
@Directive({
  selector: 'button[interactionVariantOption]',
  host: {
    type: 'button',
    '[attr.aria-pressed]': 'option()?.isPicked ?? false',
    '[attr.data-state]': 'option()?.state',
    '(click)': 'picker.pick(interactionVariantOption(), value())',
  },
})
export class VariantOption {
  protected readonly picker = inject(VariantPicker);

  /** The name of the option, such as `size`. */
  readonly interactionVariantOption = input.required<string>();
  readonly value = input.required<string>();

  protected readonly option = computed(() =>
    this.picker
      .options()
      .find(({ name }) => name === this.interactionVariantOption())
      ?.values.find(({ value }) => value === this.value()),
  );
}
