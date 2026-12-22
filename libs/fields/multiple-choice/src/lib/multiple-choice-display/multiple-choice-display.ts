import { Component, computed, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Chip, ChipGroup } from '@marketplace/design-system/chip';
import { Icon } from '@marketplace/design-system/icon';
import { readMultipleChoice, takesOwnWords } from '../multiple-choice';

/** Multiple choice on the page of a listing. */
@Component({
  selector: 'field-multiple-choice-display',
  imports: [Chip, ChipGroup, Icon, TextPipe],
  template: `
    @if (value(); as chosen) {
      @if (isOpen()) {
        <ds-chip-group [label]="attribute().label | text">
          @for (word of chosen; track word) {
            <ds-chip>{{ word | text }}</ds-chip>
          }
        </ds-chip-group>
      } @else {
        <ul>
          @for (option of chosen; track option) {
            <li><ds-icon name="check" /> {{ option | text }}</li>
          }
        </ul>
      }
    }
  `,
  styles: `
    ul {
      display: flex;
      flex-wrap: wrap;
      gap: var(--space) calc(var(--space) * 4);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    ds-icon {
      color: var(--color-success);
    }
  `,
})
export class MultipleChoiceDisplay {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly string[] | undefined, unknown>(undefined, {
    transform: readMultipleChoice,
  });

  protected readonly isOpen = computed(() =>
    takesOwnWords(this.attribute().settings),
  );
}
