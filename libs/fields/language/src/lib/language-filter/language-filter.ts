import { Component, computed, input, output, signal } from '@angular/core';
import {
  AttributeDefinition,
  FilterValue,
} from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Checkbox } from '@marketplace/design-system/checkbox';
import { toggleItem } from '@marketplace/toolkit/collections';
import { COMMON_LANGUAGES } from '../language';
import { LanguagePipe } from '../language-pipe';

/** Language beside the search results. */
@Component({
  selector: 'field-language-filter',
  imports: [Button, Checkbox, LanguagePipe, TextPipe],
  template: `
    @for (option of shown(); track option) {
      <ds-checkbox
        [checked]="value().includes(option)"
        (checkedChange)="toggle(option)"
        >{{ option | language }}</ds-checkbox
      >
    }
    @if (hidden(); as count) {
      <button
        dsButton
        type="button"
        variant="ghost"
        (click)="showAll.set(true)"
      >
        {{ 'Show {count} more' | text: { count } }}
      </button>
    }
  `,
  styles: `
    :host {
      display: grid;
      justify-items: start;
      gap: var(--space);
    }
  `,
})
export class LanguageFilter {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly string[], unknown>([], {
    transform: readChosen,
  });
  readonly valueChange = output<FilterValue | undefined>();

  protected readonly showAll = signal(false);
  private readonly options = computed(
    () => this.attribute().options ?? COMMON_LANGUAGES,
  );
  /** What is chosen stays in sight, wherever it is in the list. */
  protected readonly shown = computed(() =>
    this.options().filter(
      (option, index) =>
        this.showAll() || index < FEW || this.value().includes(option),
    ),
  );
  protected readonly hidden = computed(
    () => this.options().length - this.shown().length,
  );

  protected toggle(option: string): void {
    const chosen = toggleItem(this.value(), option);
    this.valueChange.emit(chosen.length ? chosen : undefined);
  }
}

/** How many options are there without asking for more. */
const FEW = 6;

/** Filters come from an address, where anybody can write anything. */
function readChosen(value: unknown): readonly string[] {
  return Array.isArray(value)
    ? value.filter((one) => typeof one === 'string')
    : [];
}
