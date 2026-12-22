import { Component, computed, input, output } from '@angular/core';
import { FilterValues } from '@marketplace/core/catalog/util';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Facet } from '@marketplace/core/search/util';
import { toggle } from '@marketplace/core/tables/util';
import { Chip, ChipGroup } from '@marketplace/design-system/chip';

const MOST = 8;

interface CountedOption {
  readonly name: string;
  readonly value: string;
  readonly count: number;
  readonly isChosen: boolean;
}

/** What most of the results are, and how many: one press narrows them down. */
@Component({
  selector: 'search-results-page-counts',
  imports: [Chip, ChipGroup, NumberPipe, TextPipe],
  template: `<ds-chip-group scrolling [label]="'Narrow it down' | text">
    @for (option of options(); track option.name + option.value) {
      <ds-chip
        selectable
        [selected]="option.isChosen"
        (selectedChange)="toggle(option)"
      >
        {{ option.value | text }} <small>{{ option.count | number }}</small>
      </ds-chip>
    }
  </ds-chip-group>`,
  styles: `
    :host {
      display: block;
      margin-block-end: calc(var(--space) * 5);
    }
    small {
      color: var(--color-text-muted);
    }
  `,
})
export class ResultsPageCounts {
  readonly facets = input.required<readonly Facet[]>();
  readonly filters = input.required<FilterValues>();
  readonly filtersChange = output<FilterValues>();

  protected readonly options = computed(() =>
    this.facets()
      .flatMap(({ name, options }) =>
        options.map(
          ({ value, count }): CountedOption => ({
            name,
            value,
            count,
            isChosen: this.chosenIn(name).includes(value),
          }),
        ),
      )
      .filter(({ count, isChosen }) => count > 0 || isChosen)
      .sort((one, other) => other.count - one.count)
      .slice(0, MOST),
  );

  protected toggle({ name, value, isChosen }: CountedOption): void {
    const chosen = this.chosenIn(name);
    this.filtersChange.emit({
      ...this.filters(),
      [name]: isChosen
        ? chosen.filter((one) => one !== value)
        : [...chosen, value],
    });
  }

  private chosenIn(name: string): readonly string[] {
    const chosen = this.filters()[name];
    return Array.isArray(chosen) ? (chosen as readonly string[]) : [];
  }
}
