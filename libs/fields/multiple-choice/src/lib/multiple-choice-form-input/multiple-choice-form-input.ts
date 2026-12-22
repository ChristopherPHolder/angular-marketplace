import { Component, computed, input, output } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Checkbox } from '@marketplace/design-system/checkbox';
import { toggleItem } from '@marketplace/toolkit/collections';
import { readMultipleChoice } from '../multiple-choice';

/** Multiple choice in the sell form. */
@Component({
  selector: 'field-multiple-choice-form-input',
  imports: [Checkbox, TextPipe],
  template: `
    @for (option of options(); track option) {
      <ds-checkbox
        [checked]="value()?.includes(option) ?? false"
        (checkedChange)="toggle(option)"
        >{{ option | text }}</ds-checkbox
      >
    }
  `,
  styles: `
    :host {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 12em), 1fr));
      gap: var(--space) calc(var(--space) * 4);
    }
  `,
})
export class MultipleChoiceFormInput {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly string[] | undefined, unknown>(undefined, {
    transform: readMultipleChoice,
  });
  readonly valueChange = output<readonly string[] | undefined>();

  /** Together with what the seller chose before the market took it away. */
  protected readonly options = computed(() => [
    ...new Set([...(this.attribute().options ?? []), ...(this.value() ?? [])]),
  ]);

  /** Keeps the order of the market, whatever is pressed first. */
  protected toggle(option: string): void {
    const chosen = toggleItem(this.value() ?? [], option);
    this.valueChange.emit(
      chosen.length
        ? this.options().filter((one) => chosen.includes(one))
        : undefined,
    );
  }
}
