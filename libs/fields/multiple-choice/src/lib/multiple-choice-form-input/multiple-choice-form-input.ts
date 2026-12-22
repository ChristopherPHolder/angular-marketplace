import { Component, computed, input, output } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Checkbox } from '@marketplace/design-system/checkbox';
import { TagInput } from '@marketplace/design-system/tag-input';
import { toggleItem } from '@marketplace/toolkit/collections';
import { readMultipleChoice, takesOwnWords } from '../multiple-choice';

/** Multiple choice in the sell form. */
@Component({
  selector: 'field-multiple-choice-form-input',
  imports: [Checkbox, TagInput, TextPipe],
  template: `
    @if (isOpen()) {
      <ds-tag-input
        [label]="attribute().label | text"
        [removeLabel]="'Remove' | text"
        [placeholder]="'Such as vintage or handmade' | text"
        [maxLength]="most"
        [suggestions]="attribute().options ?? []"
        [value]="value() ?? []"
        (valueChange)="valueChange.emit(read($event))"
      />
      <p>{{ 'Up to {most} tags help people find it' | text: { most } }}</p>
    } @else {
      <div>
        @for (option of options(); track option) {
          <ds-checkbox
            [checked]="value()?.includes(option) ?? false"
            (checkedChange)="toggle(option)"
            >{{ option | text }}</ds-checkbox
          >
        }
      </div>
    }
  `,
  styles: `
    div {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 12em), 1fr));
      gap: var(--space) calc(var(--space) * 4);
    }
    p {
      margin: var(--space) 0 0;
      color: var(--color-text-muted);
      font-size: 0.875em;
    }
  `,
})
export class MultipleChoiceFormInput {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly string[] | undefined, unknown>(undefined, {
    transform: readMultipleChoice,
  });
  readonly valueChange = output<readonly string[] | undefined>();

  protected readonly isOpen = computed(() =>
    takesOwnWords(this.attribute().settings),
  );
  protected readonly most = 10;
  protected readonly read = readMultipleChoice;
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
