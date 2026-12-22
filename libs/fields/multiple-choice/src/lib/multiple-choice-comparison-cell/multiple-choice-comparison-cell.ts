import { Component, computed, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { readMultipleChoice, takesOwnWords } from '../multiple-choice';

/** Next to other listings, with everything there could be: what is missing counts too. */
@Component({
  selector: 'field-multiple-choice-comparison-cell',
  imports: [Icon, TextPipe],
  template: `
    @if (value(); as chosen) {
      <ul>
        @for (option of options() ?? chosen; track option) {
          @let has = chosen.includes(option);
          <li [class.missing]="!has">
            @if (options()) {
              <ds-icon
                [name]="has ? 'check' : 'close'"
                [label]="(has ? 'Yes' : 'No') | text"
              />
            }
            {{ option | text }}
          </li>
        }
      </ul>
    }
  `,
  styles: `
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .missing {
      color: var(--color-text-muted);
    }
  `,
})
export class MultipleChoiceComparisonCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly string[] | undefined, unknown>(undefined, {
    transform: readMultipleChoice,
  });

  /** Nothing where people write what they like: nobody could have all of it. */
  protected readonly options = computed(() => {
    const { settings, options } = this.attribute();
    return takesOwnWords(settings) ? undefined : options;
  });
}
