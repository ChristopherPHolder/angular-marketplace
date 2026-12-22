import { Component, computed, inject, input, output } from '@angular/core';
import {
  AttributeDefinition,
  FilterValue,
} from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Chip } from '@marketplace/design-system/chip';
import { Combobox, ComboboxOption } from '@marketplace/design-system/combobox';
import { toggleItem } from '@marketplace/toolkit/collections';
import { countryOptions } from '../country';
import { CountryPipe } from '../country-pipe';

/** Country beside the search results. */
@Component({
  selector: 'field-country-filter',
  imports: [Chip, Combobox, CountryPipe, TextPipe],
  template: `
    @for (one of value(); track one) {
      <ds-chip
        [removeLabel]="'Remove {name}' | text: { name: (one | country) }"
        (removed)="toggle(one)"
        >{{ one | country }}</ds-chip
      >
    }
    <!-- It finds the next one, so it is emptied after every choice. -->
    <ds-combobox
      #finder
      [label]="attribute().label | text"
      [placeholder]="'Type to find one' | text"
      [emptyLabel]="'No country has this name' | text"
      [options]="left()"
      (valueChange)="toggle($event); finder.value.set('')"
    />
  `,
  styles: `
    :host {
      display: flex;
      flex-wrap: wrap;
      gap: calc(var(--space) * 2);
    }
    ds-combobox {
      flex-basis: 100%;
      min-inline-size: 0;
    }
  `,
})
export class CountryFilter {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly string[], unknown>([], {
    transform: readChosen,
  });
  readonly valueChange = output<FilterValue | undefined>();

  private readonly texts = inject(Texts);

  protected readonly left = computed<ComboboxOption[]>(() => {
    const chosen = this.value();
    return countryOptions(
      this.texts.language(),
      this.attribute().options,
    ).filter(({ value }) => !chosen.includes(value));
  });

  protected toggle(one: string): void {
    if (!one) return;
    const next = toggleItem(this.value(), one);
    this.valueChange.emit(next.length ? next : undefined);
  }
}

/** Filters come from an address, where anybody can write anything. */
function readChosen(value: unknown): readonly string[] {
  return Array.isArray(value)
    ? value.filter((one) => typeof one === 'string')
    : [];
}
