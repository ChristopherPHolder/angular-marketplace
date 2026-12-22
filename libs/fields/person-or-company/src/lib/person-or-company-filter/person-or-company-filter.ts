import { Component, computed, input, output, signal } from '@angular/core';
import {
  AttributeDefinition,
  FilterValue,
} from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Checkbox } from '@marketplace/design-system/checkbox';
import { Input } from '@marketplace/design-system/input';
import { SearchField } from '@marketplace/design-system/search-field';
import { toggleItem } from '@marketplace/toolkit/collections';
import { matchesSearch } from '@marketplace/toolkit/text';

/** Beside the search results. There can be hundreds of brands, so people type to find theirs when the list is long. */
@Component({
  selector: 'field-person-or-company-filter',
  imports: [Checkbox, Input, SearchField, TextPipe],
  templateUrl: './person-or-company-filter.html',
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
export class PersonOrCompanyFilter {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly string[], unknown>([], {
    transform: readChosen,
  });
  readonly valueChange = output<FilterValue | undefined>();

  protected readonly isLong = computed(
    () => (this.attribute().options?.length ?? 0) > IN_SIGHT,
  );
  protected readonly typed = signal('');
  /** What is chosen comes first and stays, whatever people type after it. */
  protected readonly found = computed(() => {
    const chosen = this.value();
    const others = (this.attribute().options ?? []).filter(
      (name) => !chosen.includes(name) && matchesSearch(name, this.typed()),
    );
    return [...chosen, ...others];
  });

  protected toggle(option: string): void {
    const chosen = toggleItem(this.value(), option);
    this.valueChange.emit(chosen.length ? chosen : undefined);
  }

  protected search(name: string): void {
    this.valueChange.emit(name.trim() ? [name.trim()] : undefined);
  }

  /** Enter takes the only one left, or a name the market doesn't list. */
  protected find(text: string): void {
    const left = this.found().filter((name) => !this.value().includes(name));
    const name = left.length === 1 ? left[0] : left.length ? '' : text;
    if (!name) return;
    this.toggle(name);
    this.typed.set('');
  }
}

/** How many names people look through without typing. */
const IN_SIGHT = 8;

/** Filters come from an address, where anybody can write anything. */
function readChosen(value: unknown): readonly string[] {
  return Array.isArray(value)
    ? value.filter((one) => typeof one === 'string')
    : [];
}
