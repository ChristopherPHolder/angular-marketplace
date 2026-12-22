import { Component, computed, input, output } from '@angular/core';
import {
  AttributeDefinition,
  FilterValue,
} from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Chip, ChipGroup } from '@marketplace/design-system/chip';
import { TagInput } from '@marketplace/design-system/tag-input';
import { toggleItem } from '@marketplace/toolkit/collections';
import { takesOwnWords } from '../multiple-choice';

/** Beside the search results. Where people write words of their own, they can also look for them. */
@Component({
  selector: 'field-multiple-choice-filter',
  imports: [Chip, ChipGroup, TagInput, TextPipe],
  template: `
    @if (isOpen()) {
      <ds-tag-input
        [label]="attribute().label | text"
        [removeLabel]="'Remove' | text"
        [placeholder]="'Add a tag' | text"
        [suggestions]="attribute().options ?? []"
        [value]="value()"
        (valueChange)="choose($event)"
      />
    } @else {
      <ds-chip-group [label]="attribute().label | text">
        @for (option of attribute().options; track option) {
          <ds-chip
            selectable
            [selected]="value().includes(option)"
            (selectedChange)="toggle(option)"
            >{{ option | text }}</ds-chip
          >
        }
      </ds-chip-group>
    }
  `,
})
export class MultipleChoiceFilter {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly string[], unknown>([], {
    transform: readChosen,
  });
  readonly valueChange = output<FilterValue | undefined>();

  protected readonly isOpen = computed(() =>
    takesOwnWords(this.attribute().settings),
  );

  protected toggle(option: string): void {
    this.choose(toggleItem(this.value(), option));
  }

  protected choose(words: readonly string[]): void {
    this.valueChange.emit(words.length ? words : undefined);
  }
}

/** Filters come from an address, where anybody can write anything. */
function readChosen(value: unknown): readonly string[] {
  return Array.isArray(value)
    ? value.filter((one) => typeof one === 'string')
    : [];
}
