import { Component, computed, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { hasRightCheckDigit, readBarcode } from '../barcode';

/** Barcode in a table, one line high. */
@Component({
  selector: 'field-barcode-table-cell',
  imports: [Icon, TextPipe],
  template: `
    <code>{{ value() }}</code>
    @if (isWrong()) {
      <ds-icon name="warning" [label]="'There is a mistake in it' | text" />
    }
  `,
  styles: `
    :host {
      white-space: nowrap;
    }
    ds-icon {
      color: var(--color-warning);
    }
  `,
})
export class BarcodeTableCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readBarcode,
  });

  protected readonly isWrong = computed(() => {
    const digits = this.value();
    return digits !== undefined && !hasRightCheckDigit(digits);
  });
}
