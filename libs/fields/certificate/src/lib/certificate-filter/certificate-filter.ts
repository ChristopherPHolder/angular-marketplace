import { Component, input, output, signal } from '@angular/core';
import {
  AttributeDefinition,
  FilterValue,
} from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Checkbox } from '@marketplace/design-system/checkbox';
import { Switch } from '@marketplace/design-system/switch';
import { toggleItem } from '@marketplace/toolkit/collections';

/** Beside the search results: certain certificates, or any at all when the market lists none. */
@Component({
  selector: 'field-certificate-filter',
  imports: [Checkbox, Switch, TextPipe],
  template: `
    @for (name of attribute().options; track name) {
      <ds-checkbox
        [checked]="value().includes(name)"
        (checkedChange)="toggle(name)"
        >{{ name | text }}</ds-checkbox
      >
    } @empty {
      <ds-switch
        [checked]="any()"
        (checkedChange)="valueChange.emit($event || undefined)"
        >{{ 'Only with a certificate' | text }}</ds-switch
      >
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
export class CertificateFilter {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly string[], unknown>([], {
    transform: readChosen,
  });
  readonly valueChange = output<FilterValue | undefined>();

  protected readonly any = signal(false);

  protected toggle(name: string): void {
    const chosen = toggleItem(this.value(), name);
    this.valueChange.emit(chosen.length ? chosen : undefined);
  }
}

/** Filters come from an address, where anybody can write anything. */
function readChosen(value: unknown): readonly string[] {
  return Array.isArray(value)
    ? value.filter((one) => typeof one === 'string')
    : [];
}
