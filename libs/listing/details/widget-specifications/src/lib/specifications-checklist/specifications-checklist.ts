import { Component, computed, input } from '@angular/core';
import { AttributeGroup, wordsIn } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';

/** What comes with it, each with a tick. For answers that are a list. */
@Component({
  selector: 'listing-specifications-checklist',
  imports: [Icon, TextPipe],
  template: `<ul>
    @for (word of words(); track word) {
      <li><ds-icon name="check" [size]="16" /> {{ word | text }}</li>
    }
  </ul>`,
  styles: `
    ul {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 14rem), 1fr));
      gap: calc(var(--space) * 3) calc(var(--space) * 5);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li {
      display: flex;
      align-items: start;
      gap: calc(var(--space) * 2);
    }
    ds-icon {
      flex: none;
      margin-block-start: 0.2em;
      color: var(--color-primary);
    }
  `,
})
export class SpecificationsChecklist {
  readonly groups = input.required<readonly AttributeGroup[]>();

  protected readonly words = computed(() => [
    ...new Set(
      this.groups().flatMap(({ attributes }) =>
        attributes.flatMap(({ value }) => wordsIn(value)),
      ),
    ),
  ]);
}
