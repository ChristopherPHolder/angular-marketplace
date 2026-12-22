import { Component, computed, input, output, signal } from '@angular/core';
import {
  AttributeDefinition,
  FilterValue,
} from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Checkbox } from '@marketplace/design-system/checkbox';
import { SearchField } from '@marketplace/design-system/search-field';
import { toggleItem } from '@marketplace/toolkit/collections';
import { matchesSearch } from '@marketplace/toolkit/text';

/** Beside the search results. There can be hundreds of brands, so people type to find theirs. */
@Component({
  selector: 'field-brand-filter',
  imports: [Checkbox, SearchField, TextPipe],
  template: `
    <ds-search-field
      [label]="'Find a brand' | text"
      [clearLabel]="'Clear' | text"
      [placeholder]="'Find a brand' | text"
      [(value)]="search"
      (searched)="find($event)"
    />
    @for (brand of found(); track brand) {
      <ds-checkbox
        [checked]="value().includes(brand)"
        (checkedChange)="toggle(brand)"
        >{{ brand }}</ds-checkbox
      >
    }
  `,
  styles: `
    :host {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: var(--space);
      max-block-size: 24em;
      overflow-y: auto;
    }
  `,
})
export class BrandFilter {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly string[], unknown>([], {
    transform: readChosen,
  });
  readonly valueChange = output<FilterValue | undefined>();

  protected readonly search = signal('');
  /** What is chosen comes first and stays, whatever people type after it. */
  protected readonly found = computed(() => {
    const chosen = this.value();
    const others = (this.attribute().options ?? []).filter(
      (brand) => !chosen.includes(brand) && matchesSearch(brand, this.search()),
    );
    return [...chosen, ...others];
  });

  protected toggle(brand: string): void {
    const chosen = toggleItem(this.value(), brand);
    this.valueChange.emit(chosen.length ? chosen : undefined);
  }

  /** Enter takes the only one left, or a brand the market doesn't list. */
  protected find(text: string): void {
    const left = this.found().filter((brand) => !this.value().includes(brand));
    const brand = left.length === 1 ? left[0] : left.length ? '' : text;
    if (!brand) return;
    this.toggle(brand);
    this.search.set('');
  }
}

/** Filters come from an address, where anybody can write anything. */
function readChosen(value: unknown): readonly string[] {
  return Array.isArray(value)
    ? value.filter((one) => typeof one === 'string')
    : [];
}
